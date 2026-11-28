import { QUESTIONS } from '../data/questions';
import type {
  AnswerValue,
  Dimension,
  DimensionScore,
  MbtiType,
  Pole,
  TestResult,
} from '../types/mbti';

export const DIMENSION_META: Record<
  Dimension,
  {
    firstPole: Pole;
    secondPole: Pole;
    firstLabel: string;
    secondLabel: string;
    rpgStatName: string;
    firstTrait: string;
    secondTrait: string;
  }
> = {
  EI: {
    firstPole: 'E',
    secondPole: 'I',
    firstLabel: 'E 外向充能',
    secondLabel: 'I 内向回血',
    rpgStatName: '社交魔力',
    firstTrait: '人群与互动是你的能量泉水',
    secondTrait: '独处与静思让你满血复活',
  },
  SN: {
    firstPole: 'S',
    secondPole: 'N',
    firstLabel: 'S 实感落地',
    secondLabel: 'N 直觉脑洞',
    rpgStatName: '洞察视野',
    firstTrait: '偏爱眼见为实的细节与实战经验',
    secondTrait: '偏爱未来蓝图、隐喻与奇思妙想',
  },
  TF: {
    firstPole: 'T',
    secondPole: 'F',
    firstLabel: 'T 理性锋刃',
    secondLabel: 'F 共情暖流',
    rpgStatName: '决策天平',
    firstTrait: '以客观逻辑与效率为最高准则',
    secondTrait: '以人心温度与价值共鸣为先',
  },
  JP: {
    firstPole: 'J',
    secondPole: 'P',
    firstLabel: 'J 秩序掌控',
    secondLabel: 'P 自由随性',
    rpgStatName: '行动节奏',
    firstTrait: '享受规划清晰、提前掌控的安全感',
    secondTrait: '享受留白探索、随时应变的松弛感',
  },
};

export function getStrengthLabel(percent: number): string {
  if (percent >= 80) return '极强倾向';
  if (percent >= 65) return '鲜明倾向';
  if (percent >= 55) return '温和倾向';
  return '双面平衡';
}

export function buildDimensionScore(
  dimension: Dimension,
  firstPercentRaw: number
): DimensionScore {
  const meta = DIMENSION_META[dimension];
  const clampedFirst = Math.max(5, Math.min(95, Math.round(firstPercentRaw)));
  const secondPercent = 100 - clampedFirst;
  const isFirstDominant = clampedFirst >= 50;
  const dominant = isFirstDominant ? meta.firstPole : meta.secondPole;
  const dominantPercent = isFirstDominant ? clampedFirst : secondPercent;

  return {
    dimension,
    firstPole: meta.firstPole,
    secondPole: meta.secondPole,
    firstPercent: clampedFirst,
    secondPercent,
    dominant,
    strengthLabel: getStrengthLabel(dominantPercent),
    traitNote: isFirstDominant ? meta.firstTrait : meta.secondTrait,
  };
}

/**
 * Pure scoring engine for the 28-question 5-point spectrum test.
 * For each question:
 *   answer < 0 leans toward question.leftPole by |answer| (1 or 2)
 *   answer > 0 leans toward question.rightPole by answer (1 or 2)
 *   answer === 0 is neutral
 */
export function calculateMbtiResult(
  answers: Record<number, AnswerValue>,
  nickname = ''
): TestResult {
  const rawNet: Record<Dimension, number> = {
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0,
  };
  const maxAbs: Record<Dimension, number> = {
    EI: 0,
    SN: 0,
    TF: 0,
    JP: 0,
  };

  for (const q of QUESTIONS) {
    const val = answers[q.id] ?? 0;
    const meta = DIMENSION_META[q.dimension];
    maxAbs[q.dimension] += 2;

    if (val === 0) continue;

    const chosenPole: Pole = val < 0 ? q.leftPole : q.rightPole;
    const magnitude = Math.abs(val);

    if (chosenPole === meta.firstPole) {
      rawNet[q.dimension] += magnitude;
    } else {
      rawNet[q.dimension] -= magnitude;
    }
  }

  const dimensions = {} as Record<Dimension, DimensionScore>;

  (['EI', 'SN', 'TF', 'JP'] as Dimension[]).forEach((dim) => {
    const maxScore = maxAbs[dim] || 14;
    // Map [-maxScore, +maxScore] -> [10%, 90%] with smooth precision,
    // keeping slight deterministic edge if exact 0 (51% -> firstPole or balanced)
    const ratio = (rawNet[dim] + maxScore) / (2 * maxScore); // 0 .. 1
    let firstPercent = Math.round(ratio * 100);
    if (rawNet[dim] === 0) {
      // Tie-breaker: slight edge to secondPole (I, N, F, P) vs firstPole?
      // Use deterministic 51/49 favoring firstPole (E, S, T, J) only when rawNet >= 0
      firstPercent = 50;
    }
    dimensions[dim] = buildDimensionScore(dim, firstPercent);
  });

  const type = (dimensions.EI.dominant +
    dimensions.SN.dominant +
    dimensions.TF.dominant +
    dimensions.JP.dominant) as MbtiType;

  return {
    type,
    nickname: nickname.trim().slice(0, 12),
    dimensions,
    createdAt: Date.now(),
  };
}
