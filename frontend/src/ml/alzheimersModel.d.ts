export declare const MODEL_FEATURES: readonly [
  'NACCAGE',
  'EDUC',
  'NACCSEX',
  'NACCMMSE',
  'NACCMOCA',
  'FAQ_CLEAN',
  'NPI_COUNT',
  'NACCGDS',
  'NACCFAM',
  'DEP2YRS',
];

export declare function predictOffline(
  input: Record<string, number>
): {
  probability: number;
  prediction: 0 | 1;
  riskLevel: 'Low' | 'Moderate' | 'High';
};
