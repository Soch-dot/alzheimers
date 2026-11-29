import { describe, expect, it } from 'vitest';
import {
  evaluateAttentionSerial7,
  evaluateAttentionSpellWorld,
  evaluateMmseBatchOffline,
  evaluateOrientationTime,
  evaluateRepetition,
  evaluateWriting,
} from './offlineRules';

describe('offlineRules', () => {
  it('scores Orientation to Time deterministically with number-word parsing', () => {
    const fixedNow = new Date(2026, 10, 28, 12, 0, 0); // Nov 28, 2026 (Saturday, fall)
    expect(evaluateOrientationTime('year', 'twenty twenty-six', fixedNow)?.correct).toBe(true);
    expect(evaluateOrientationTime('season', 'autumn', fixedNow)?.correct).toBe(true);
    expect(evaluateOrientationTime('date', '28th', fixedNow)?.correct).toBe(true);
    expect(evaluateOrientationTime('day', 'sat', fixedNow)?.correct).toBe(true);
    expect(evaluateOrientationTime('month', 'month of november', fixedNow)?.correct).toBe(true);
    expect(evaluateOrientationTime('year', '1999', fixedNow)?.correct).toBe(false);
  });

  it('scores Serial 7s and WORLD backwards', () => {
    expect(evaluateAttentionSerial7('1', 'ninety-three')?.correct).toBe(true);
    expect(evaluateAttentionSerial7('5', '65')?.correct).toBe(true);
    expect(evaluateAttentionSerial7('2', '85')?.correct).toBe(false);

    expect(evaluateAttentionSpellWorld('1', 'd')?.correct).toBe(true);
    expect(evaluateAttentionSpellWorld('5', 'W')?.correct).toBe(true);
    expect(evaluateAttentionSpellWorld('3', 'X')?.correct).toBe(false);
  });

  it('handles Levenshtein fuzzy matching for objects and location', () => {
    const batch = evaluateMmseBatchOffline({
      'orientation_place.state': {
        question: 'State?',
        response: 'Maharastra', // 1-char typo
        expected: 'Maharashtra',
      },
      'registration.1': {
        question: 'Object 1',
        response: 'an aple', // article + 1-char typo
        expected: 'Apple',
      },
      'naming.wristwatch': {
        question: 'What is this?',
        response: 'watch',
        expected: 'Wristwatch',
      },
      'naming.pencil': {
        question: 'What is this?',
        response: 'pensil',
        expected: 'Pencil',
      },
    });
    expect(batch.items['orientation_place.state'].correct).toBe(true);
    expect(batch.items['registration.1'].correct).toBe(true);
    expect(batch.items['naming.wristwatch'].correct).toBe(true);
    expect(batch.items['naming.pencil'].correct).toBe(true);
  });

  it('scores Repetition and Writing heuristics', () => {
    expect(evaluateRepetition('phrase', 'no ifs ands or buts')?.correct).toBe(true);
    expect(evaluateRepetition('phrase', 'completely wrong')?.correct).toBe(false);

    expect(evaluateWriting('sentence', 'The sun shines brightly today.')?.correct).toBe(true);
    expect(evaluateWriting('sentence', 'hello')?.correct).toBe(false);
  });

  it('scores Indian-language recall equivalents and Monsoon season', () => {
    const monsoonDate = new Date(2026, 6, 15, 12, 0, 0); // July 15, 2026
    expect(evaluateOrientationTime('season', 'Monsoon', monsoonDate)?.correct).toBe(true);

    const batch = evaluateMmseBatchOffline({
      'registration.1': { question: 'Object 1', response: 'सेब', expected: 'Apple' },
      'registration.2': { question: 'Object 2', response: 'mez', expected: 'Table' },
      'delayed_recall.3': { question: 'Object 3', response: 'sikka', expected: 'Penny' },
    });
    expect(batch.items['registration.1'].correct).toBe(true);
    expect(batch.items['registration.2'].correct).toBe(true);
    expect(batch.items['delayed_recall.3'].correct).toBe(true);
  });
});
