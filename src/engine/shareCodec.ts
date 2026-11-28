import { ALL_MBTI_TYPES } from '../data/profiles';
import { buildDimensionScore } from './scoring';
import type { AnswerValue, MbtiType, TestResult } from '../types/mbti';

const STORAGE_PROGRESS_KEY = 'mbti_rpg_progress_v1';
const STORAGE_LAST_RESULT_KEY = 'mbti_rpg_last_result_v1';
const STORAGE_NICKNAME_KEY = 'mbti_rpg_nickname_v1';

export interface SavedProgress {
  answers: Record<number, AnswerValue>;
  currentIndex: number;
  nickname: string;
  updatedAt: number;
}

/**
 * Encode TestResult into compact URL query string:
 * ?r=INTJ-26-34-74-71&n=小冰
 * Numbers represent E%, S%, T%, J% (firstPole percentages).
 */
export function encodeResultToQuery(result: TestResult): string {
  const params = new URLSearchParams();
  const compact = [
    result.type,
    result.dimensions.EI.firstPercent,
    result.dimensions.SN.firstPercent,
    result.dimensions.TF.firstPercent,
    result.dimensions.JP.firstPercent,
  ].join('-');
  params.set('r', compact);
  if (result.nickname.trim()) {
    params.set('n', result.nickname.trim().slice(0, 12));
  }
  return `?${params.toString()}`;
}

export function buildShareUrl(result: TestResult): string {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}${encodeResultToQuery(result)}`;
}

/**
 * Decode compact URL query string into TestResult.
 * Returns null if absent or invalid.
 */
export function decodeResultFromSearch(search: string): TestResult | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('r');
    if (!raw) return null;

    const parts = raw.split('-');
    if (parts.length !== 5) return null;

    const [typeRaw, eRaw, sRaw, tRaw, jRaw] = parts;
    const typeUpper = typeRaw.toUpperCase() as MbtiType;
    if (!ALL_MBTI_TYPES.includes(typeUpper)) return null;

    const nums = [eRaw, sRaw, tRaw, jRaw].map((v) => Number(v));
    if (nums.some((n) => !Number.isFinite(n) || n < 0 || n > 100)) {
      return null;
    }

    const [ePct, sPct, tPct, jPct] = nums;
    const nickname = (params.get('n') ?? '').trim().slice(0, 12);

    const dimensions = {
      EI: buildDimensionScore('EI', ePct),
      SN: buildDimensionScore('SN', sPct),
      TF: buildDimensionScore('TF', tPct),
      JP: buildDimensionScore('JP', jPct),
    };

    // Ensure decoded type respects explicit type in URL even on 50/50 edge
    dimensions.EI.dominant = typeUpper[0] as 'E' | 'I';
    dimensions.SN.dominant = typeUpper[1] as 'S' | 'N';
    dimensions.TF.dominant = typeUpper[2] as 'T' | 'F';
    dimensions.JP.dominant = typeUpper[3] as 'J' | 'P';

    return {
      type: typeUpper,
      nickname,
      dimensions,
      createdAt: Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveProgress(progress: SavedProgress): void {
  try {
    localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota/private-mode errors
  }
}

export function loadProgress(): SavedProgress | null {
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedProgress;
    if (!parsed || typeof parsed.answers !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_PROGRESS_KEY);
  } catch {
    // Ignore
  }
}

export function saveLastResult(result: TestResult): void {
  try {
    localStorage.setItem(STORAGE_LAST_RESULT_KEY, JSON.stringify(result));
  } catch {
    // Ignore
  }
}

export function loadLastResult(): TestResult | null {
  try {
    const raw = localStorage.getItem(STORAGE_LAST_RESULT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as TestResult;
    if (!parsed || !ALL_MBTI_TYPES.includes(parsed.type)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveNickname(nickname: string): void {
  try {
    localStorage.setItem(STORAGE_NICKNAME_KEY, nickname.trim().slice(0, 12));
  } catch {
    // Ignore
  }
}

export function loadNickname(): string {
  try {
    return localStorage.getItem(STORAGE_NICKNAME_KEY) ?? '';
  } catch {
    return '';
  }
}
