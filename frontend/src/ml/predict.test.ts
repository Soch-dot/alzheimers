import { describe, expect, it } from 'vitest';
import { runOfflinePrediction } from './predict';

describe('runOfflinePrediction', () => {
  it('returns Low risk for a healthy clinical profile', () => {
    const res = runOfflinePrediction({
      MMSE: 29,
      FunctionalAssessment: 9.5,
      ADL: 9.5,
      MemoryComplaints: 0,
      BehavioralProblems: 0,
      Age: 64,
      EducationLevel: 3,
      SleepQuality: 8.0,
      PhysicalActivity: 7.0,
      FamilyHistoryAlzheimers: 0,
    });
    expect(res.riskLevel).toBe('Low');
    expect(res.prediction).toBe(0);
    expect(res.probability).toBeLessThan(0.35);
  });

  it('returns Moderate risk for a mild borderline profile', () => {
    const res = runOfflinePrediction({
      MMSE: 26,
      FunctionalAssessment: 9.0,
      ADL: 9.0,
      MemoryComplaints: 1,
      BehavioralProblems: 0,
      Age: 75,
      EducationLevel: 1,
      SleepQuality: 6.0,
      PhysicalActivity: 3.5,
      FamilyHistoryAlzheimers: 1,
    });
    expect(res.riskLevel).toBe('Moderate');
    expect(res.probability).toBeGreaterThanOrEqual(0.35);
    expect(res.probability).toBeLessThan(0.65);
  });

  it('returns High risk for a high-risk clinical profile', () => {
    const res = runOfflinePrediction({
      MMSE: 14,
      FunctionalAssessment: 2.0,
      ADL: 2.5,
      MemoryComplaints: 1,
      BehavioralProblems: 1,
      Age: 82,
      EducationLevel: 0,
      SleepQuality: 4.5,
      PhysicalActivity: 1.0,
      FamilyHistoryAlzheimers: 1,
    });
    expect(res.riskLevel).toBe('High');
    expect(res.prediction).toBe(1);
    expect(res.probability).toBeGreaterThanOrEqual(0.65);
  });

  it('uses explicit NACC override fields directly when provided', () => {
    const healthyOverride = runOfflinePrediction({
      MMSE: 24,
      FunctionalAssessment: 2.0,
      ADL: 2.0,
      MemoryComplaints: 1,
      BehavioralProblems: 1,
      Age: 68,
      EducationLevel: 2,
      SleepQuality: 5.0,
      PhysicalActivity: 2.0,
      FamilyHistoryAlzheimers: 0,
      NACCMOCA: 28,
      FAQ_CLEAN: 0,
      NPI_COUNT: 0,
      NACCGDS: 1,
      NACCSEX: 1,
      DEP2YRS: 0,
    });
    const impairedOverride = runOfflinePrediction({
      MMSE: 24,
      FunctionalAssessment: 9.5,
      ADL: 9.5,
      MemoryComplaints: 0,
      BehavioralProblems: 0,
      Age: 68,
      EducationLevel: 2,
      SleepQuality: 9.0,
      PhysicalActivity: 8.0,
      FamilyHistoryAlzheimers: 0,
      NACCMOCA: 12,
      FAQ_CLEAN: 20,
      NPI_COUNT: 6,
      NACCGDS: 8,
      NACCSEX: 1,
      DEP2YRS: 1,
    });
    expect(healthyOverride.probability).toBeLessThan(impairedOverride.probability);
    expect(impairedOverride.riskLevel).toBe('High');
  });

  it('clamps out-of-range inputs safely without returning NaN', () => {
    const res = runOfflinePrediction({
      MMSE: 999,
      FunctionalAssessment: -10,
      ADL: 50,
      MemoryComplaints: 1,
      BehavioralProblems: 0,
      Age: 10,
      EducationLevel: 9,
      SleepQuality: 0,
      PhysicalActivity: -5,
      FamilyHistoryAlzheimers: 0,
    });
    expect(Number.isFinite(res.probability)).toBe(true);
    expect(res.probability).toBeGreaterThanOrEqual(0);
    expect(res.probability).toBeLessThanOrEqual(1);
  });
});
