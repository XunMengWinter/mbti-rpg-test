import type { MbtiType, PixelSpriteData } from '../types/mbti';

const BASE_PALETTE = {
  k: '#2D243B', // pixel outline
  s: '#FFD6B8', // skin
  d: '#E5AE8A', // skin shade
  w: '#FFFDF6', // white highlight
  g: '#F4B41B', // gold
  o: '#C87D0E', // gold shade
  m: '#CBD5E1', // silver / steel
  n: '#7E8BA3', // steel shade
  r: '#E85D75', // rose / ruby
  y: '#FFE066', // bright star
  u: '#8D5B4C', // leather / wood
};

/**
 * 16 bespoke 16x16 pixel-art RPG adventurer sprites.
 * Every grid is strictly 16 rows x 16 chars ('.' = transparent).
 */
export const PIXEL_SPRITES: Record<MbtiType, PixelSpriteData> = {
  // INTJ: Shadow Strategist — Pointed arcane wizard hat + crystal staff
  INTJ: {
    palette: {
      ...BASE_PALETTE,
      p: '#7B5EA7',
      b: '#4C3570',
      a: '#C084FC',
      h: '#251D33',
    },
    grid: [
      '......kk........',
      '.....kppk.......',
      '....kpppbk......',
      '...kppppbbk..ak.',
      '..kkbbbbbbkk.aka',
      '...kkkkkkkk..kpk',
      '...khsssshk..k.k',
      '...kskssksk..k..',
      '....kssssk...k..',
      '...kkbbbbkk..k..',
      '..kbbpgppbbk.k..',
      '..kbppgppbbk.k..',
      '..k.kppppk.k.k..',
      '....kbbbbk...k..',
      '....kk..kk......',
      '....kk..kk......',
    ],
  },

  // INTP: Arcane Alchemist — Goggles + bubbling cyan potion flask
  INTP: {
    palette: {
      ...BASE_PALETTE,
      p: '#6D5499',
      b: '#443269',
      a: '#38BDF8',
      c: '#A5F3FC',
      h: '#3B2F4A',
    },
    grid: [
      '.....kkkkkk.....',
      '....khhhhhhk....',
      '...khhhhhhhhk...',
      '...kkgkggkgkk...',
      '...kkmkmmkmkk...',
      '...khsssshk.....',
      '...kskssksk..ck.',
      '....kssssk..kck.',
      '...kkppppkk.kak.',
      '..kppwppwppkkak.',
      '..kppwppwppkkaa.',
      '..k.kppppk..kkk.',
      '....kbbbbk......',
      '....kbbbbk......',
      '....kk..kk......',
      '....kk..kk......',
    ],
  },

  // ENTJ: Imperial Commander — Golden crown + royal cape + greatsword
  ENTJ: {
    palette: {
      ...BASE_PALETTE,
      p: '#8B469B',
      b: '#542461',
      a: '#F43F5E',
      h: '#2F213B',
    },
    grid: [
      '....k.k..k.k..m.',
      '....kgkggkgk.kmk',
      '....kggggggk.kmk',
      '...khhhhhhhhkkmk',
      '...khsssshk..kmk',
      '...kskssksk..kmk',
      '....kssssk..kgk.',
      '..kkaggggaakkuk.',
      '.kaappppppppakk.',
      '.kaappggppbbk...',
      '.kabppppppbbk...',
      '..k.kbbbbk......',
      '....kmmmmk......',
      '....knnnnk......',
      '....kk..kk......',
      '....kk..kk......',
    ],
  },

  // ENTP: Chaos Trickster — Jester twin-horned hat + lightning wand
  ENTP: {
    palette: {
      ...BASE_PALETTE,
      p: '#8B5CF6',
      b: '#5B21B6',
      a: '#FACC15',
      h: '#4A315E',
    },
    grid: [
      '..kyk......kyk..',
      '..kpk..kk..kpk..',
      '...kpkkppkkpk.y.',
      '....kppppppk.kyk',
      '...kbbggggbbk.k.',
      '...khsssshk..ka.',
      '...kskssksk..ku.',
      '....ksrrsk..kuk.',
      '...kkppppkk.ku..',
      '..kppappappkku..',
      '..kbbppppbbkk...',
      '..k.kppppk......',
      '....kbbbbk......',
      '....kpk.kpk.....',
      '....kk...kk.....',
      '................',
    ],
  },

  // INFJ: Mystic Oracle — Hooded sage + glowing spirit lantern
  INFJ: {
    palette: {
      ...BASE_PALETTE,
      p: '#2E9B78',
      b: '#1C634C',
      a: '#99F6E4',
      h: '#1F3B3A',
    },
    grid: [
      '.....kkkkkk.....',
      '....kppppppk....',
      '...kppbbbbppk...',
      '...kpphhhhppk...',
      '...kphsssshpk...',
      '...kpkskskppk.k.',
      '...kppssssppkaka',
      '....kkppppkk.awa',
      '...kppggggppkaka',
      '..kpppbaabpppkk.',
      '..kpppbppbppk...',
      '..k.kppppppk....',
      '....kbbbbbbk....',
      '....kbbbbbbk....',
      '....kk....kk....',
      '................',
    ],
  },

  // INFP: Dream Healer — Flower crown + glowing heart staff
  INFP: {
    palette: {
      ...BASE_PALETTE,
      p: '#3BB28B',
      b: '#237A5D',
      a: '#F472B6',
      c: '#FDE047',
      h: '#5A3E52',
    },
    grid: [
      '................',
      '....kakckak.....',
      '...kpppppppk.aa.',
      '...khhhhhhhkaraa',
      '...khsssshk.kark',
      '...kskssksk..kk.',
      '....kssssk...ku.',
      '...kkppppkk..ku.',
      '..kppwppwppk.ku.',
      '..kpppaapppk.ku.',
      '..k.kppppk.k.ku.',
      '....kbbbbk...ku.',
      '....kbbbbk......',
      '....kk..kk......',
      '....kk..kk......',
      '................',
    ],
  },

  // ENFJ: Radiant Paladin — Winged gold circlet + sun sword
  ENFJ: {
    palette: {
      ...BASE_PALETTE,
      p: '#2A9D7C',
      b: '#1A6B53',
      a: '#FDE68A',
      h: '#6E472B',
    },
    grid: [
      '..w..kkkk..w..a.',
      '.kwkkggggkkwkaka',
      '..khhhhhhhhk.kmk',
      '...khsssshk..kmk',
      '...kskssksk..kmk',
      '....kssssk..kgk.',
      '..kkggggggkk.uk.',
      '.kppggwwggppkk..',
      '.kppggppggppk...',
      '.kbbppppppbbk...',
      '..k.kmmmmk......',
      '....kppppk......',
      '....kbbbbk......',
      '....kk..kk......',
      '....kk..kk......',
      '................',
    ],
  },

  // ENFP: Starlight Bard — Feathered beret + wooden lute
  ENFP: {
    palette: {
      ...BASE_PALETTE,
      p: '#34B388',
      b: '#1F7A5B',
      a: '#FBBF24',
      c: '#FB7185',
      h: '#7C4A2D',
    },
    grid: [
      '..........cc....',
      '.....kkkkkck....',
      '....kppppppk....',
      '...kppbbbbppk...',
      '...khhhhhhhk....',
      '...khsssshk.....',
      '...kskssksk..ku.',
      '....kssssk..kuuk',
      '..kkaccccaakkuuk',
      '.kpppppppppkkuuk',
      '.kpppaaaappkkuu.',
      '..k.kppppk.kku..',
      '....kbbbbk......',
      '....kpk.kpk.....',
      '....kk...kk.....',
      '................',
    ],
  },

  // ISTJ: Iron Sentinel — Plumed knight helmet + heavy tower shield
  ISTJ: {
    palette: {
      ...BASE_PALETTE,
      p: '#3578B5',
      b: '#1E4C78',
      a: '#60A5FA',
      h: '#2D3748',
    },
    grid: [
      '......kk........',
      '.....kppk.......',
      '....kmmmmk......',
      '...kmmwwmmk.....',
      '...kmnkkmmk.....',
      '...kmssssmk.kkkk',
      '....kmmmmk..kppk',
      '...kkppppkk.kpgk',
      '..kmmppppmmkkpgk',
      '..kmnppppnnkkpgk',
      '..k.kmmmmk..kppk',
      '....knnnnk..kbbk',
      '....kmmmmk...kk.',
      '....kk..kk......',
      '....kk..kk......',
      '................',
    ],
  },

  // ISFJ: Hearth Keeper — Cozy blue mantle + warm glowing lantern
  ISFJ: {
    palette: {
      ...BASE_PALETTE,
      p: '#4689C8',
      b: '#285A8A',
      a: '#FBBF24',
      c: '#FEF3C7',
      h: '#5C4033',
    },
    grid: [
      '.....kkkkkk.....',
      '....kppppppk....',
      '...kppwwwwppk...',
      '...kphhhhhhpk...',
      '...khsssshk.....',
      '...kskssksk.....',
      '....kssssk...kk.',
      '...kkwwwwkk.kack',
      '..kppwwwwppkacck',
      '..kppppppppkack.',
      '..kppbbbbppk.kk.',
      '..k.kppppk......',
      '....kbbbbk......',
      '....kbbbbk......',
      '....kk..kk......',
      '................',
    ],
  },

  // ESTJ: Iron Marshal — Crested officer cap + war hammer
  ESTJ: {
    palette: {
      ...BASE_PALETTE,
      p: '#2E6DA4',
      b: '#1A4369',
      a: '#F59E0B',
      h: '#2C2538',
    },
    grid: [
      '....kkkkkk...kk.',
      '...kppggppk.kmmk',
      '...kbbbbbbk.kmmk',
      '...khhhhhhk..ku.',
      '...khsssshk..ku.',
      '...kskssksk..ku.',
      '....kssssk...ku.',
      '..kkggggggkk.ku.',
      '.kggppppppggkku.',
      '.kbbppggppbbkk..',
      '..k.kppppk......',
      '....kbbbbk......',
      '....kmmmmk......',
      '....kk..kk......',
      '....kk..kk......',
      '................',
    ],
  },

  // ESFJ: Tavern Keeper — Ribbon cap + golden frothy mug
  ESFJ: {
    palette: {
      ...BASE_PALETTE,
      p: '#4F91CC',
      b: '#2C6191',
      a: '#F4B41B',
      c: '#FFFBEB',
      h: '#6B4423',
    },
    grid: [
      '....kwwwwk......',
      '...kwwrrwwk.....',
      '...khhhhhhk.....',
      '...khsssshk.....',
      '...kskssksk.ccc.',
      '....ksrrsk.kccck',
      '...kkppppkkkaaak',
      '..kppwwwwppkaak.',
      '..kppwwwwppkaaak',
      '..kppwwwwppkkkk.',
      '..k.kppppk......',
      '....kbbbbk......',
      '....kbbbbk......',
      '....kk..kk......',
      '....kk..kk......',
      '................',
    ],
  },

  // ISTP: Lone Artificer — Mechanic headband & goggles + giant wrench
  ISTP: {
    palette: {
      ...BASE_PALETTE,
      p: '#D97724',
      b: '#964B0F',
      a: '#38BDF8',
      h: '#2D2736',
    },
    grid: [
      '.....kkkkkk..mm.',
      '....khhhhhhkmkkm',
      '...kbbakkabbkmk.',
      '...khsssshk..km.',
      '...kskssksk..km.',
      '....kssssk...km.',
      '...kkbbbbkk..km.',
      '..kppggggppk.km.',
      '..kppbbbbppkkm..',
      '..k.kppppk.kkm..',
      '....kggggk......',
      '....kbbbbk......',
      '....knnnnk......',
      '....kk..kk......',
      '....kk..kk......',
      '................',
    ],
  },

  // ISFP: Wilderness Artist — Painter beret + colorful paintbrush
  ISFP: {
    palette: {
      ...BASE_PALETTE,
      p: '#E28533',
      b: '#A35312',
      a: '#EC4899',
      c: '#34D399',
      h: '#5C3A2E',
    },
    grid: [
      '................',
      '....kkkkkkk..aa.',
      '...kpppppppkaca.',
      '...kppbbbbpk.km.',
      '...khhhhhhk..ku.',
      '...khsssshk..ku.',
      '...kskssksk..ku.',
      '....kssssk...ku.',
      '...kkcccckk..ku.',
      '..kppppppppkku..',
      '..kpppaapppkku..',
      '..k.kppppk......',
      '....kbbbbk......',
      '....kk..kk......',
      '....kk..kk......',
      '................',
    ],
  },

  // ESTP: Gale Mercenary — Crimson bandana + dual daggers
  ESTP: {
    palette: {
      ...BASE_PALETTE,
      p: '#DC6B19',
      b: '#943F08',
      a: '#EF4444',
      h: '#3A2820',
    },
    grid: [
      '....kkkkkk......',
      '...khhhhhhk.....',
      '..kaaaaaaaakk...',
      '..k.hsssshk.....',
      '....kskssksk..m.',
      '.....kssssk..kmk',
      '.m..kkppppkk.kmk',
      'kmkkppggggppkgk.',
      'kmkkbbppppbbk.k.',
      '.kgkk.kppppk....',
      '..k...kbbbbk....',
      '......kpk.kpk...',
      '......kpk.kpk...',
      '......kk...kk...',
      '................',
      '................',
    ],
  },

  // ESFP: Bonfire Dancer — Starry headband + golden flame ribbon
  ESFP: {
    palette: {
      ...BASE_PALETTE,
      p: '#EA8428',
      b: '#AD530A',
      a: '#FDE047',
      c: '#F43F5E',
      h: '#5E3323',
    },
    grid: [
      '......ya........',
      '....kkggkk...cc.',
      '...khhhhhhk.cacc',
      '...khsssshk..ca.',
      '...kskssksk..kc.',
      '....ksrrsk...kc.',
      '..kkcccccckk.kc.',
      '.kppaawwaappkk..',
      '.kppppppppppk...',
      '.kccppppppcck...',
      '..k.kppppk......',
      '....kbbbbk......',
      '....kac.cak.....',
      '....kk...kk.....',
      '................',
      '................',
    ],
  },
};
