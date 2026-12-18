/**
 * T-Rex im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: riesiger Kopf mit breitem Grinsen und Zähnchen, winzige Ärmchen,
 * kräftiger Schwanz, Zacken auf dem Kopf.
 *
 * Schichten (hinten → vorne):
 *   Schwanz → Zacken → Körper → Ärmchen → Füße → Kopf → Gesicht → Schal
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Sonnenbrille + Wangenrouge
 *   neutral  8–22 °C  runde Augen, entspanntes Lächeln
 *   cold     0–8 °C  besorgte Augen, Schal, Schneeflocken, Zittern
 *   frozen    < 0 °C  X-Augen, Eiszapfen, Schal, starkes Zittern
 */

import type { Look, AnimalProps } from '../../shared';
import { OUTLINE } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
  PetSunglasses, PetFrozenEyes, PetWorriedBrows,
} from '../../petParts';

const TREX_FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#b4d3c6',
  neutral: '#6fbf5e',
  warm:    '#8cc24a',
};

const TREX_LIGHT: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#dbeae4',
  neutral: '#d9efb4',
  warm:    '#f3eca6',
};

const TREX_ACCENT: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#86ab9c',
  neutral: '#3f8f45',
  warm:    '#e08a2e',
};

const IVORY = '#f8f1de';

export function TrexV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = TREX_FUR[mood];
  const light  = TREX_LIGHT[mood];
  const accent = TREX_ACCENT[mood];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanz ── */}
      <path d="M44,57 C55,59 64,66 64,72 C62,76 52,75 44,73 Z" fill={fur} {...line} />

      {/* ── Kopfzacken ── */}
      <path d="M21,21 L24,11 L30,17 Z M28,17 L33,7 L38,17 Z M36,17 L42,11 L45,21 Z" fill={accent} {...line} />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M22,46 C16,54 15,66 19,73 L47,73 C51,66 50,54 44,46 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="62" rx="9" ry="10" fill={light} />

      {/* ── Winzige Ärmchen ── */}
      <path d="M20,59 C25,59 29,62 28,66 C26,68 25,66 24,65 C21,66 18,62 20,59 Z" fill={fur} {...line} />
      <path d="M46,59 C41,59 37,62 38,66 C40,68 41,66 42,65 C45,66 48,62 46,59 Z" fill={fur} {...line} />

      {/* ── Füße mit Krallen ── */}
      {[21, 45].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="73" rx="8" ry="4.5" fill={fur} {...line} />
          {[-4, 0, 4].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy="75" rx="1.2" ry="1.5" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* ── Großer Kopf ── */}
      <path d="M33,15 C45,15 52,22 52,32 C52,44 45,53 33,53 C21,53 14,44 14,32 C14,22 21,15 33,15 Z" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 5, y: 14 }} right={{ x: 61, y: 18 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} y={18} />

      {/* ── Nasenlöcher und Maul ── */}
      <circle cx="30" cy="38" r="1" fill={OUTLINE} />
      <circle cx="36" cy="38" r="1" fill={OUTLINE} />
      {(mood === 'neutral' || mood === 'warm') && (
        <>
          <path d="M22,42 Q33,51 44,42" {...line} strokeWidth="1.3" />
          <path d="M25,44 L27,47.6 L29,45.7 Z M37,45.7 L39,47.6 L41,44 Z" fill="white" {...line} strokeWidth="0.8" />
        </>
      )}
      {mood === 'cold' && <path d="M29,46.5 Q33,42.5 37,46.5" {...line} strokeWidth="1.3" />}
      {mood === 'frozen' && (
        <path d="M27,45 Q28.5,43 30,45 Q31.5,47 33,45 Q34.5,43 36,45 Q37.5,47 39,45" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="21" y1="29" x2="26" y2="29" {...line} />
          <line x1="40" y1="29" x2="45" y2="29" {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="23.5" cy="29" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="42.5" cy="29" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="24.1" cy="27.9" r="0.9" fill="white" />
          <circle cx="43.1" cy="27.9" r="0.9" fill="white" />
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: 24, w: 12, h: 10, rx: 4 }}
        leftX={17.5} rightX={36.5}
        leftTemple={[17.5, 29, 16, 27.5]}
        rightTemple={[48.5, 29, 50, 27.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 20, y1: 22.5, x2: 26, y2: 24.5 }}
        rightBrow={{ x1: 40, y1: 24.5, x2: 46, y2: 22.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 20.5, t: 26, r: 26.5, b: 32 }}
        rightBox={{ l: 39.5, t: 26, r: 45.5, b: 32 }}
      />

      <PetBlush mood={mood} leftCx={19.5} rightCx={46.5} cy={37} rx={3.5} ry={2.5} />

      <PetScarf mood={mood} x={16} y={50} width={34} knotCx={46} knotCy={57} />
    </PetSvg>
  );
}
