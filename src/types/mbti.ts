export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';

export type Pole = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export type AnswerValue = -2 | -1 | 0 | 1 | 2;

export type CampId = 'NT' | 'NF' | 'SJ' | 'SP';

export type MbtiType =
  | 'INTJ'
  | 'INTP'
  | 'ENTJ'
  | 'ENTP'
  | 'INFJ'
  | 'INFP'
  | 'ENFJ'
  | 'ENFP'
  | 'ISTJ'
  | 'ISFJ'
  | 'ESTJ'
  | 'ESFJ'
  | 'ISTP'
  | 'ISFP'
  | 'ESTP'
  | 'ESFP';

export interface Question {
  id: number;
  dimension: Dimension;
  sceneTag: string;
  prompt: string;
  leftPole: Pole;
  rightPole: Pole;
  leftLabel: string;
  rightLabel: string;
}

export interface CampMeta {
  id: CampId;
  name: string;
  subtitle: string;
  color: string;
  darkColor: string;
  softBg: string;
}

export interface PairMatch {
  type: MbtiType;
  reason: string;
}

export interface PersonalityProfile {
  type: MbtiType;
  rpgTitle: string;
  englishClass: string;
  camp: CampId;
  rarity: string;
  hashtags: [string, string, string];
  quote: string;
  summary: string;
  buffs: [string, string, string];
  debuffs: [string, string, string];
  loveGuide: string;
  workGuide: string;
  bestAllies: [PairMatch, PairMatch];
  chaoticRivals: [PairMatch, PairMatch];
}

export interface DimensionScore {
  dimension: Dimension;
  firstPole: Pole;
  secondPole: Pole;
  firstPercent: number;
  secondPercent: number;
  dominant: Pole;
  strengthLabel: string;
  traitNote: string;
}

export interface TestResult {
  type: MbtiType;
  nickname: string;
  dimensions: Record<Dimension, DimensionScore>;
  createdAt: number;
}

export interface PixelSpriteData {
  grid: string[];
  palette: Record<string, string>;
}
