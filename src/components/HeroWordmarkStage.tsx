import { CSSProperties, useState } from 'react';
import {
  Coins,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Video,
  Zap,
} from 'lucide-react';
import {
  HERO_ORBS,
  HERO_WORDMARK,
  HeroOrbIconName,
  buildWordmarkGlyphs,
} from '../utils/heroMotion';

const ECHO_REPEAT = `${HERO_WORDMARK} · ${HERO_WORDMARK} · ${HERO_WORDMARK} · ${HERO_WORDMARK} · `;
const ECHO_ROWS = [
  { row: -2, outer: true, reverse: false },
  { row: -1, outer: false, reverse: true },
  { row: 1, outer: false, reverse: false },
  { row: 2, outer: true, reverse: true },
];

function OrbIcon({ name, color }: { name: HeroOrbIconName; color: string }) {
  const props = {
    className: 'h-3.5 w-3.5 shrink-0',
    style: { color, filter: `drop-shadow(0 0 6px ${color})` },
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'video':
      return <Video {...props} />;
    case 'coins':
      return <Coins {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
  }
}

/**
 * Animated centerpiece stage inspired by floating studio typography, adapted
 * to RewardHub Pro's Reels / Automation Software / Brand Rewards niche.
 */
export function HeroWordmarkStage() {
  const [replaySeed, setReplaySeed] = useState(0);
  const { glyphs, visibleLetterCount } = buildWordmarkGlyphs(HERO_WORDMARK);

  return (
    <div className="rh-hero-stage" data-testid="hero-wordmark-stage">
      {/* 4 Outlined Echo Marquee Rows Behind the Foreground Wordmark */}
      <div className="rh-hero-echoes" aria-hidden="true">
        {ECHO_ROWS.map((item) => (
          <div
            key={item.row}
            className={`rh-hero-echo-row${item.outer ? ' is-outer' : ''}${
              item.reverse ? ' is-rev' : ''
            }`}
            style={{ '--row': item.row } as CSSProperties}
          >
            <div className="rh-hero-echo-track">
              <span>{ECHO_REPEAT}</span>
              <span>{ECHO_REPEAT}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Gradient Wordmark with Per-Letter Drop Entrance (Click to Replay) */}
      <button
        key={replaySeed}
        type="button"
        onClick={() => setReplaySeed((n) => n + 1)}
        title="Replay RewardHub Pro animation"
        aria-label="RewardHub Pro — click to replay entrance animation"
        className="rh-hero-word border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
      >
        {glyphs.map((glyph, index) => {
          if (glyph.isSpace) {
            return <span key={`space-${index}`} className="w-[0.22em]" aria-hidden="true" />;
          }
          const positionPercent =
            visibleLetterCount > 1
              ? (glyph.letterIndex / (visibleLetterCount - 1)) * 100
              : 50;

          return (
            <span
              key={`letter-${index}`}
              className="rh-hero-letter-drop"
              style={{ '--i': glyph.letterIndex } as CSSProperties}
            >
              <span
                className="rh-hero-letter"
                style={{
                  backgroundSize: `${Math.max(visibleLetterCount * 95, 100)}% 100%`,
                  backgroundPosition: `${positionPercent.toFixed(2)}% 50%`,
                }}
              >
                {glyph.char}
              </span>
            </span>
          );
        })}
      </button>

      {/* 6 Floating Niche Feature Pills & Glowing Icon Orbs */}
      {HERO_ORBS.map((orb, index) => (
        <div
          key={`${replaySeed}-${orb.id}`}
          data-orb-id={orb.id}
          className="rh-hero-orb"
          style={
            {
              left: `${orb.leftPercent}%`,
              top: `${orb.topPercent}%`,
              zIndex: orb.zIndex,
              '--i': index,
              '--orb-color': orb.colorHex,
              '--orb-rgb': orb.colorRgb,
            } as CSSProperties
          }
        >
          <div className="rh-hero-orb-in">
            <div className="rh-hero-orb-float">
              <div
                className={`rh-hero-orb-badge${
                  orb.variant === 'icon' ? ' is-icon' : ''
                }`}
                title={orb.label}
              >
                {orb.hasPulseDot && (
                  <span className="rh-hero-orb-dot" aria-hidden="true" />
                )}
                <OrbIcon name={orb.icon} color={orb.colorHex} />
                {orb.variant === 'pill' && (
                  <span className="rh-hero-orb-label">{orb.label}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
