import type { PredictionResponse } from '../api';
import type { AlzheimersModelInput } from '../ml/predict';
import type { DetailsDraft } from './details';
import type { MMSEState } from './state';

const HISTORY_KEY = 'cogniguard_assessment_history_v1';
const MAX_ENTRIES = 50;

export interface AssessmentHistoryEntry {
  id: string;
  timestamp: string;
  mmseScore: number;
  patientName?: string;
  details?: DetailsDraft;
  mmseState?: MMSEState | null;
  input: AlzheimersModelInput;
  result: PredictionResponse;
}

export function loadHistory(): AssessmentHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is AssessmentHistoryEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as AssessmentHistoryEntry).id === 'string' &&
        typeof (item as AssessmentHistoryEntry).timestamp === 'string' &&
        typeof (item as AssessmentHistoryEntry).mmseScore === 'number' &&
        typeof (item as AssessmentHistoryEntry).result?.probability === 'number'
    );
  } catch {
    return [];
  }
}

export function saveHistoryEntry(
  mmseScore: number,
  input: AlzheimersModelInput,
  result: PredictionResponse,
  details?: DetailsDraft,
  mmseState?: MMSEState | null
): AssessmentHistoryEntry[] {
  const entry: AssessmentHistoryEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    mmseScore,
    patientName: details?.PatientName?.trim() || undefined,
    details: details ? structuredClone(details) : undefined,
    mmseState: mmseState ? structuredClone(mmseState) : null,
    input,
    result,
  };
  const next = [entry, ...loadHistory()].slice(0, MAX_ENTRIES);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Fallback if storage quota is tight: strip canvas previewData and retry
    try {
      const compact = next.map((e) =>
        e.mmseState
          ? {
              ...e,
              mmseState: {
                ...e.mmseState,
                copying: { ...e.mmseState.copying, previewData: null },
              },
            }
          : e
      );
      localStorage.setItem(HISTORY_KEY, JSON.stringify(compact));
    } catch {
      // non-fatal
    }
  }
  return next;
}

export function deleteHistoryEntry(id: string): AssessmentHistoryEntry[] {
  const next = loadHistory().filter((e) => e.id !== id);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // non-fatal
  }
  return next;
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}
