export const HERO_WORDMARK = 'RewardHub Pro';

export type HeroOrbIconName =
  | 'shield'
  | 'zap'
  | 'video'
  | 'coins'
  | 'smartphone'
  | 'sparkles';

export interface HeroOrbSpec {
  id: string;
  label: string;
  variant: 'pill' | 'icon';
  icon: HeroOrbIconName;
  leftPercent: number;
  topPercent: number;
  zIndex: number;
  colorHex: string;
  colorRgb: string;
  hasPulseDot?: boolean;
}

export interface WordmarkGlyph {
  char: string;
  letterIndex: number;
  isSpace: boolean;
}

export const HERO_ORBS: HeroOrbSpec[] = [
  {
    id: 'direct-campaigns',
    label: 'Direct Brand Work',
    variant: 'pill',
    icon: 'shield',
    leftPercent: 48,
    topPercent: 6,
    zIndex: 25,
    colorHex: '#34d399',
    colorRgb: '16, 185, 129',
  },
  {
    id: 'free-software',
    label: 'Free Insta Software',
    variant: 'pill',
    icon: 'zap',
    leftPercent: 6,
    topPercent: 55,
    zIndex: 25,
    colorHex: '#a78bfa',
    colorRgb: '139, 92, 246',
    hasPulseDot: true,
  },
  {
    id: 'reels-shorts',
    label: 'FB · IG · YT Reels',
    variant: 'pill',
    icon: 'video',
    leftPercent: 32,
    topPercent: 80,
    zIndex: 25,
    colorHex: '#fb7185',
    colorRgb: '244, 63, 94',
  },
  {
    id: 'instant-payouts',
    label: 'UPI & USDT Payouts',
    variant: 'pill',
    icon: 'coins',
    leftPercent: 68,
    topPercent: 79,
    zIndex: 26,
    colorHex: '#fbbf24',
    colorRgb: '245, 158, 11',
  },
  {
    id: 'mobile-ready',
    label: 'Phone + PC Workflow',
    variant: 'icon',
    icon: 'smartphone',
    leftPercent: 17,
    topPercent: 13,
    zIndex: 15,
    colorHex: '#818cf8',
    colorRgb: '99, 102, 241',
  },
  {
    id: 'vip-access',
    label: 'Instant VIP Access',
    variant: 'icon',
    icon: 'sparkles',
    leftPercent: 83,
    topPercent: 13,
    zIndex: 15,
    colorHex: '#fcd34d',
    colorRgb: '251, 191, 36',
  },
];

/**
 * Split the hero wordmark into per-glyph metadata for staggered drop-in animations.
 */
export function buildWordmarkGlyphs(wordmark: string): {
  glyphs: WordmarkGlyph[];
  visibleLetterCount: number;
} {
  let letterIndex = 0;
  const glyphs: WordmarkGlyph[] = Array.from(wordmark).map((char) => {
    if (char === ' ') {
      return { char, letterIndex: -1, isSpace: true };
    }
    const current = { char, letterIndex, isSpace: false };
    letterIndex += 1;
    return current;
  });

  return { glyphs, visibleLetterCount: letterIndex };
}
