export declare const MODEL_FEATURES: readonly [
  'MMSE',
  'FunctionalAssessment',
  'ADL',
  'MemoryComplaints',
  'BehavioralProblems',
  'Age',
  'EducationLevel',
  'SleepQuality',
  'PhysicalActivity',
  'FamilyHistoryAlzheimers',
];

export declare function predictOffline(
  input: Record<string, number>
): {
  probability: number;
  prediction: 0 | 1;
  riskLevel: 'Low' | 'Moderate' | 'High';
};
