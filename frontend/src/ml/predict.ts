import { MODEL_FEATURES, predictOffline } from './alzheimersModel.js';

export type RiskLevel = 'Low' | 'Moderate' | 'High';

export interface AlzheimersModelInput {
  MMSE: number;
  FunctionalAssessment: number;
  ADL: number;
  MemoryComplaints: number;
  BehavioralProblems: number;
  Age: number;
  EducationLevel: number;
  SleepQuality: number;
  PhysicalActivity: number;
  FamilyHistoryAlzheimers: number;
}

export interface OfflinePredictionResult {
  probability: number;
  prediction: 0 | 1;
  riskLevel: RiskLevel;
}

export { MODEL_FEATURES };

/**
 * Type-safe wrapper around the offline XGBoost/GBDT decision-tree model.
 * Clamps inputs to valid clinical ranges and returns calibrated probability,
 * binary prediction, and risk tier ('Low' | 'Moderate' | 'High').
 */
export function runOfflinePrediction(input: AlzheimersModelInput): OfflinePredictionResult {
  const sanitized: Record<string, number> = {
    MMSE: clamp(input.MMSE, 0, 30),
    FunctionalAssessment: clamp(input.FunctionalAssessment, 0, 10),
    ADL: clamp(input.ADL, 0, 10),
    MemoryComplaints: input.MemoryComplaints ? 1 : 0,
    BehavioralProblems: input.BehavioralProblems ? 1 : 0,
    Age: clamp(input.Age, 18, 120),
    EducationLevel: clamp(Math.round(input.EducationLevel), 0, 3),
    SleepQuality: clamp(input.SleepQuality, 4, 10),
    PhysicalActivity: clamp(input.PhysicalActivity, 0, 10),
    FamilyHistoryAlzheimers: input.FamilyHistoryAlzheimers ? 1 : 0,
  };

  const result = predictOffline(sanitized);
  const probability = Number.isFinite(result.probability)
    ? clamp(result.probability, 0, 1)
    : 0;

  let riskLevel: RiskLevel = 'Low';
  if (probability >= 0.65) riskLevel = 'High';
  else if (probability >= 0.35) riskLevel = 'Moderate';

  return {
    probability: Number(probability.toFixed(4)),
    prediction: probability >= 0.45 ? 1 : 0,
    riskLevel,
  };
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}
