import { describe, expect, it } from 'vitest';
import { ALL_MBTI_TYPES, PROFILES } from '../../data/profiles';
import { QUESTIONS } from '../../data/questions';
import { PIXEL_SPRITES } from '../../data/sprites';
import { calculateMbtiResult } from '../scoring';
import { decodeResultFromSearch, encodeResultToQuery } from '../shareCodec';
import type { AnswerValue, Dimension } from '../../types/mbti';

describe('Question bank integrity', () => {
  it('contains exactly 28 questions balanced 7 per dimension', () => {
    expect(QUESTIONS).toHaveLength(28);
    const counts: Record<Dimension, number> = { EI: 0, SN: 0, TF: 0, JP: 0 };
    const ids = new Set<number>();

    for (const q of QUESTIONS) {
      counts[q.dimension] += 1;
      ids.add(q.id);
      expect(q.prompt.trim().length).toBeGreaterThan(5);
      expect(q.leftLabel.trim().length).toBeGreaterThan(2);
      expect(q.rightLabel.trim().length).toBeGreaterThan(2);
    }

    expect(ids.size).toBe(28);
    expect(counts).toEqual({ EI: 7, SN: 7, TF: 7, JP: 7 });
  });
});

describe('16 personality profiles and pixel sprites integrity', () => {
  it('defines all 16 profiles with valid allies and rivals', () => {
    expect(ALL_MBTI_TYPES).toHaveLength(16);
    for (const type of ALL_MBTI_TYPES) {
      const profile = PROFILES[type];
      expect(profile).toBeDefined();
      expect(profile.type).toBe(type);
      expect(profile.hashtags).toHaveLength(3);
      expect(profile.buffs).toHaveLength(3);
      expect(profile.debuffs).toHaveLength(3);
      profile.bestAllies.forEach((ally) => {
        expect(ALL_MBTI_TYPES).toContain(ally.type);
      });
      profile.chaoticRivals.forEach((rival) => {
        expect(ALL_MBTI_TYPES).toContain(rival.type);
      });
    }
  });

  it('defines crisp 16x16 pixel sprites with valid palette keys for all 16 types', () => {
    for (const type of ALL_MBTI_TYPES) {
      const sprite = PIXEL_SPRITES[type];
      expect(sprite).toBeDefined();
      expect(sprite.grid).toHaveLength(16);
      for (const row of sprite.grid) {
        expect(row).toHaveLength(16);
        for (const ch of row) {
          if (ch !== '.') {
            expect(sprite.palette[ch]).toBeDefined();
          }
        }
      }
    }
  });
});

describe('MBTI scoring engine', () => {
  it('accurately computes ESTJ when choosing E/S/T/J strongly on every question', () => {
    const answers: Record<number, AnswerValue> = {};
    for (const q of QUESTIONS) {
      const firstPole = q.dimension[0];
      answers[q.id] = q.leftPole === firstPole ? -2 : 2;
    }

    const result = calculateMbtiResult(answers, '铁血勇者');
    expect(result.type).toBe('ESTJ');
    expect(result.nickname).toBe('铁血勇者');
    (['EI', 'SN', 'TF', 'JP'] as Dimension[]).forEach((dim) => {
      expect(result.dimensions[dim].firstPercent).toBe(95);
      expect(result.dimensions[dim].secondPercent).toBe(5);
      expect(
        result.dimensions[dim].firstPercent + result.dimensions[dim].secondPercent
      ).toBe(100);
    });
  });

  it('accurately computes INFP when choosing I/N/F/P strongly on every question', () => {
    const answers: Record<number, AnswerValue> = {};
    for (const q of QUESTIONS) {
      const secondPole = q.dimension[1];
      answers[q.id] = q.leftPole === secondPole ? -2 : 2;
    }

    const result = calculateMbtiResult(answers);
    expect(result.type).toBe('INFP');
    (['EI', 'SN', 'TF', 'JP'] as Dimension[]).forEach((dim) => {
      expect(result.dimensions[dim].firstPercent).toBe(5);
      expect(result.dimensions[dim].secondPercent).toBe(95);
    });
  });

  it('handles all-neutral answers cleanly without NaN and sums to 100%', () => {
    const answers: Record<number, AnswerValue> = {};
    for (const q of QUESTIONS) {
      answers[q.id] = 0;
    }
    const result = calculateMbtiResult(answers);
    expect(ALL_MBTI_TYPES).toContain(result.type);
    (['EI', 'SN', 'TF', 'JP'] as Dimension[]).forEach((dim) => {
      expect(
        result.dimensions[dim].firstPercent + result.dimensions[dim].secondPercent
      ).toBe(100);
    });
  });
});

describe('Share URL codec', () => {
  it('round-trips TestResult including Chinese nickname', () => {
    const answers: Record<number, AnswerValue> = {};
    for (const q of QUESTIONS) {
      // Pick I, N, T, J strongly
      const target =
        q.dimension === 'EI'
          ? 'I'
          : q.dimension === 'SN'
            ? 'N'
            : q.dimension === 'TF'
              ? 'T'
              : 'J';
      answers[q.id] = q.leftPole === target ? -2 : 2;
    }

    const original = calculateMbtiResult(answers, '像素小冰');
    const query = encodeResultToQuery(original);
    const decoded = decodeResultFromSearch(query);

    expect(decoded).not.toBeNull();
    expect(decoded?.type).toBe('INTJ');
    expect(decoded?.nickname).toBe('像素小冰');
    expect(decoded?.dimensions.EI.firstPercent).toBe(original.dimensions.EI.firstPercent);
    expect(decoded?.dimensions.TF.firstPercent).toBe(original.dimensions.TF.firstPercent);
  });

  it('gracefully returns null for malformed query parameters', () => {
    expect(decodeResultFromSearch('')).toBeNull();
    expect(decodeResultFromSearch('?r=XXXX-50-50-50-50')).toBeNull();
    expect(decodeResultFromSearch('?r=INTJ-999-50-50-50')).toBeNull();
    expect(decodeResultFromSearch('?r=INTJ-50-50')).toBeNull();
  });
});
