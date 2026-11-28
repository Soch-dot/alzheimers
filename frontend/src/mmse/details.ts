import type { AlzheimersModelInput } from '../ml/predict';

/**
 * Assessment Details draft state for the 9 non-MMSE clinical/demographic
 * features required by `MODEL_FEATURES` (MMSE is auto-populated upon
 * completing the interactive MMSE screening).
 */
export interface DetailsDraft {
  PatientName?: string;
  Age: string;
  EducationLevel: number | '';
  FamilyHistoryAlzheimers: number | '';
  PhysicalActivity: string;
  SleepQuality: string;
  FunctionalAssessment: string;
  ADL: string;
  MemoryComplaints: number | '';
  BehavioralProblems: number | '';
}

export const EMPTY_DETAILS: DetailsDraft = {
  PatientName: '',
  Age: '',
  EducationLevel: '',
  FamilyHistoryAlzheimers: '',
  PhysicalActivity: '',
  SleepQuality: '',
  FunctionalAssessment: '',
  ADL: '',
  MemoryComplaints: '',
  BehavioralProblems: '',
};

export interface DetailFieldConfig {
  name: keyof DetailsDraft;
  label: string;
  required: boolean;
  type: 'number' | 'select';
  min?: number;
  max?: number;
  step?: number;
  allowDecimal?: boolean;
  /** Display unit appended to the range help text (e.g. "50–100 years"). */
  unit?: string;
  options?: { value: number | string; label: string }[];
}

/**
 * Single source of truth for the 9 clinical/demographic inputs collected
 * before/alongside the MMSE screening.
 */
export const DETAILS_FIELDS: DetailFieldConfig[] = [
  {
    name: 'Age',
    label: 'Age',
    required: true,
    type: 'number',
    min: 50,
    max: 100,
    unit: 'years',
  },
  {
    name: 'EducationLevel',
    label: 'Education Level',
    required: true,
    type: 'select',
    options: [
      { value: 0, label: 'None' },
      { value: 1, label: 'High School' },
      { value: 2, label: "Bachelor's" },
      { value: 3, label: 'Higher Degree' },
    ],
  },
  {
    name: 'FamilyHistoryAlzheimers',
    label: "Family History of Alzheimer's",
    required: true,
    type: 'select',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' },
    ],
  },
  {
    name: 'MemoryComplaints',
    label: 'Memory Complaints',
    required: true,
    type: 'select',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' },
    ],
  },
  {
    name: 'BehavioralProblems',
    label: 'Behavioral Problems',
    required: true,
    type: 'select',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' },
    ],
  },
  {
    name: 'FunctionalAssessment',
    label: 'Functional Assessment Score',
    required: true,
    type: 'number',
    min: 0,
    max: 10,
    step: 0.1,
    allowDecimal: true,
    unit: '0–10 scale (higher = better)',
  },
  {
    name: 'ADL',
    label: 'Activities of Daily Living (ADL)',
    required: true,
    type: 'number',
    min: 0,
    max: 10,
    step: 0.1,
    allowDecimal: true,
    unit: '0–10 scale (higher = more independent)',
  },
  {
    name: 'SleepQuality',
    label: 'Sleep Quality Score',
    required: true,
    type: 'number',
    min: 4,
    max: 10,
    step: 0.1,
    allowDecimal: true,
    unit: '4–10 scale',
  },
  {
    name: 'PhysicalActivity',
    label: 'Physical Activity',
    required: true,
    type: 'number',
    min: 0,
    max: 10,
    step: 0.1,
    allowDecimal: true,
    unit: 'hrs/week (0–10)',
  },
];

export function fieldRangeLabel(field: DetailFieldConfig): string | null {
  if (field.type !== 'number' || field.min === undefined || field.max === undefined) {
    return null;
  }
  return field.unit && field.unit.includes('scale')
    ? field.unit
    : `${field.min}–${field.max}${field.unit ? ' ' + field.unit : ''}`;
}

export function sanitizeNumericInput(value: string, allowDecimal = false): string {
  if (!allowDecimal) {
    const digitsOnly = value.replace(/\D/g, '');
    return digitsOnly.replace(/^0+(?=\d)/, '');
  }
  const cleaned = value.replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  const integer = parts[0].replace(/^0+(?=\d)/, '');
  if (parts.length === 1) return integer;
  return `${integer || '0'}.${parts.slice(1).join('')}`;
}

export function parseField(field: keyof DetailsDraft, draft: DetailsDraft): number | null {
  const raw = draft[field];
  if (raw === '' || raw === null || raw === undefined) return null;
  if (typeof raw === 'number') return raw;
  const trimmed = raw.trim();
  if (trimmed === '' || trimmed === '.') return null;
  const n = Number(trimmed);
  return Number.isFinite(n) ? n : null;
}

export function fieldValid(name: keyof DetailsDraft, draft: DetailsDraft): boolean {
  const cfg = DETAILS_FIELDS.find((f) => f.name === name);
  if (!cfg) return false;
  const raw = draft[name];
  if (raw === '' || raw === null || raw === undefined) return !cfg.required;
  if (cfg.type === 'select') {
    return typeof raw === 'number' && (cfg.options?.some((o) => o.value === raw) ?? false);
  }
  const n = parseField(name, draft);
  if (n === null) return false;
  if (cfg.min !== undefined && n < cfg.min) return false;
  if (cfg.max !== undefined && n > cfg.max) return false;
  return true;
}

export function fieldError(name: keyof DetailsDraft, draft: DetailsDraft): string | null {
  const cfg = DETAILS_FIELDS.find((f) => f.name === name);
  if (!cfg) return null;
  const raw = draft[name];
  if (raw === '' || raw === null || raw === undefined) return null;
  if (fieldValid(name, draft)) return null;
  if (cfg.type === 'select') return 'Invalid selection';
  if (cfg.min !== undefined && cfg.max !== undefined) {
    return `Enter a value between ${cfg.min} and ${cfg.max}`;
  }
  return 'Enter a valid number';
}

export function detailsValid(draft: DetailsDraft): boolean {
  return DETAILS_FIELDS.every((field) => fieldValid(field.name, draft));
}

export function detailsToPatientInput(draft: DetailsDraft, mmse: number): AlzheimersModelInput {
  return {
    MMSE: mmse,
    FunctionalAssessment: parseField('FunctionalAssessment', draft) ?? 0,
    ADL: parseField('ADL', draft) ?? 0,
    MemoryComplaints: parseField('MemoryComplaints', draft) ?? 0,
    BehavioralProblems: parseField('BehavioralProblems', draft) ?? 0,
    Age: parseField('Age', draft) ?? 0,
    EducationLevel: parseField('EducationLevel', draft) ?? 0,
    SleepQuality: parseField('SleepQuality', draft) ?? 4,
    PhysicalActivity: parseField('PhysicalActivity', draft) ?? 0,
    FamilyHistoryAlzheimers: parseField('FamilyHistoryAlzheimers', draft) ?? 0,
  };
}

export function formatDetailValue(name: keyof DetailsDraft, draft: DetailsDraft): string {
  const cfg = DETAILS_FIELDS.find((f) => f.name === name);
  const raw = draft[name];
  if (raw === '' || raw === null || raw === undefined) return '—';
  if (cfg?.type === 'select') {
    return cfg.options?.find((o) => o.value === raw)?.label ?? String(raw);
  }
  return String(raw);
}
