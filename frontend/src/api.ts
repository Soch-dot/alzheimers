import type { AlzheimersModelInput, RiskLevel } from './ml/predict';
import { evaluateMmseBatchOffline } from './mmse/offlineRules';

export type PatientInput = AlzheimersModelInput;

export interface PredictionResponse {
  probability: number;
  prediction: 0 | 1;
  riskLevel: RiskLevel;
  alzheimers_detected: boolean;
  detection_percentage: number;
}

/**
 * Runs 100% offline Alzheimer's risk inference, lazy-loading the bundled
 * decision-tree model chunk on demand.
 */
export const predictAlzheimers = async (
  data: PatientInput
): Promise<PredictionResponse> => {
  const { runOfflinePrediction } = await import('./ml/predict');
  const res = runOfflinePrediction(data);
  return {
    probability: res.probability,
    prediction: res.prediction,
    riskLevel: res.riskLevel,
    alzheimers_detected: res.prediction === 1,
    detection_percentage: Number((res.probability * 100).toFixed(1)),
  };
};

export interface MmseBatchItem {
  question: string;
  response: string;
  expected: string;
}

export interface MmseBatchItemResult {
  correct: boolean;
  score: number;
  confidence: number;
  reason: string;
}

export interface MmseBatchResponse {
  items: Record<string, MmseBatchItemResult>;
  errors?: Record<string, string>;
}

/**
 * Evaluates all collected MMSE items 100% offline using deterministic rules,
 * Levenshtein fuzzy matching, and sentence-writing heuristics.
 */
export const evaluateMmseBatch = async (
  items: Record<string, MmseBatchItem>
): Promise<MmseBatchResponse> => {
  return evaluateMmseBatchOffline(items);
};
