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
  // Optional exact NACC clinical fields (used directly when provided)
  NACCSEX?: number;
  NACCMOCA?: number;
  FAQ_CLEAN?: number;
  NPI_COUNT?: number;
  NACCGDS?: number;
  DEP2YRS?: number;
}

export interface OfflinePredictionResult {
  probability: number;
  prediction: 0 | 1;
  riskLevel: RiskLevel;
}

export { MODEL_FEATURES };

const EDU_TO_YEARS: Record<number, number> = {
  0: 0,
  1: 12,
  2: 16,
  3: 18,
};

// Clinical MMSE (21-30) -> MoCA crosswalk when MoCA is omitted (index = mmse - 21).
const MMSE_TO_MOCA_HIGH = [17, 18, 19, 20, 21, 23, 24, 26, 27, 29];

function mmseToMoca(mmse: number): number {
  const m = clamp(Math.round(mmse), 0, 30);
  return m >= 21 ? MMSE_TO_MOCA_HIGH[m - 21] : Math.max(0, m - 4);
}

/**
 * Type-safe wrapper around the offline full-NACC XGBoost model
 * (`nacc_core10_alzheimersModel.js`, n=169,433 visits, 0.9934 ROC-AUC).
 * Maps CogniGuard's 10-field screening schema into the exact NACC feature vector.
 */
export function runOfflinePrediction(input: AlzheimersModelInput): OfflinePredictionResult {
  const mmse = clamp(input.MMSE, 0, 30);
  const fa = clamp(input.FunctionalAssessment, 0, 10);
  const adl = clamp(input.ADL, 0, 10);
  const mem = input.MemoryComplaints ? 1 : 0;
  const beh = input.BehavioralProblems ? 1 : 0;
  const eduCode = clamp(Math.round(input.EducationLevel), 0, 3);
  const sleep = clamp(input.SleepQuality, 4, 10);

  // shortcut: PhysicalActivity is kept on AlzheimersModelInput for UI/history compatibility;
  // NACC core_screening omits it (near-zero AD correlation).
  const naccVector: Record<string, number> = {
    NACCAGE: clamp(input.Age, 18, 115),
    EDUC: EDU_TO_YEARS[eduCode] ?? 12,
    NACCSEX: input.NACCSEX === 1 || input.NACCSEX === 2 ? input.NACCSEX : 2,
    NACCMMSE: mmse,
    NACCMOCA: Number.isFinite(input.NACCMOCA) ? clamp(input.NACCMOCA!, 0, 30) : mmseToMoca(mmse),
    FAQ_CLEAN: Number.isFinite(input.FAQ_CLEAN)
      ? clamp(input.FAQ_CLEAN!, 0, 30)
      : clamp(Math.round((10 - (fa + adl) / 2) * 3), 0, 30),
    NPI_COUNT: Number.isFinite(input.NPI_COUNT)
      ? clamp(input.NPI_COUNT!, 0, 12)
      : clamp(beh * 2 + mem, 0, 12),
    NACCGDS: Number.isFinite(input.NACCGDS)
      ? clamp(input.NACCGDS!, 0, 15)
      : clamp(Math.round((10 - sleep) * 0.8), 0, 15),
    NACCFAM: input.FamilyHistoryAlzheimers ? 1 : 0,
    DEP2YRS: input.DEP2YRS === 0 || input.DEP2YRS === 1 ? input.DEP2YRS : beh,
  };

  const result = predictOffline(naccVector);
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
