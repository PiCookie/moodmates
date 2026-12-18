/**
 * Ankylosaurus im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: breiter Panzer mit Höckern und Stacheln (Hauptmerkmal),
 * Schwanzkeule, breiter niedriger Kopf mit Hörnchen.
 *
 * Schichten (hinten → vorne):
 *   Schwanzkeule → Stacheln → Panzer → Beine → Kopf → Gesicht → Schal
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

const ANKYLOSAURUS_FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#c5cfd3',
  neutral: '#d6ad6c',
  warm:    '#e2aa55',
};

const ANKYLOSAURUS_LIGHT: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#e4eaec',
  neutral: '#f4ddb0',
  warm:    '#fbe3a4',
};

const ANKYLOSAURUS_ACCENT: Record<Look, string> = {
  frozen:  '#7c9fe8',
  cold:    '#8496a5',
  neutral: '#9a6f3f',
  warm:    '#a9672c',
};

const IVORY = '#f8f1de';

export function AnkylosaurusV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = ANKYLOSAURUS_FUR[mood];
  const light  = ANKYLOSAURUS_LIGHT[mood];
  const accent = ANKYLOSAURUS_ACCENT[mood];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanz mit Keule ── */}
      <path d="M48,59 C54,59 56.5,55 56.5,48 L60.5,48 C62.5,58 58,66 48,66 Z" fill={fur} {...line} />
      <circle cx="59.5" cy="45" r="5" fill={accent} {...line} />
      <circle cx="58" cy="43.5" r="1.2" fill={light} />

      {/* ── Kleine Stacheln, spiegelgleich entlang des Rückens ── */}
      <path d="M29.8,27 L33,20.5 L36.2,27 Z M18.7,31.7 L18.2,24.5 L24.3,28.5 Z M11.8,40.5 L8,34.4 L15.2,35.1 Z M9.8,51.6 L3.6,47.9 L10.3,45.2 Z M41.7,28.5 L47.8,24.5 L47.3,31.7 Z M50.8,35.1 L58,34.4 L54.2,40.5 Z M55.7,45.2 L62.4,47.9 L56.2,51.6 Z" fill={IVORY} {...line} strokeWidth="1.2" />

      {/* ── Panzer mit Höckern ── */}
      <circle cx="33" cy="50" r="24" fill={accent} {...line} />
      {[[33, 31], [23, 33.5], [43, 33.5], [13, 50], [53, 50], [15.5, 60.5], [50.5, 60.5]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill={light} />
      ))}

      {/* ── Vorderbeine mit Zehennägeln ── */}
      {[20, 36].map((x) => (
        <g key={x}>
          <path d={`M${x},62 L${x},72 C${x},78 ${x + 10},78 ${x + 10},72 L${x + 10},62`} fill={fur} {...line} />
          {[2.5, 5, 7.5].map((dx) => (
            <ellipse key={dx} cx={x + dx} cy="74.2" rx="1.1" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* ── Hörnchen und breiter Kopf ── */}
      <path d="M19,46 L11,37 L25,40 Z M47,46 L55,37 L41,40 Z" fill={IVORY} {...line} />
      <path d="M33,37 C45,37 50,43 50,52 C50,62 43,66 33,66 C23,66 16,62 16,52 C16,43 21,37 33,37 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="58" rx="11" ry="6.5" fill={light} />

      <PetSnowflakes mood={mood} left={{ x: 5, y: 16 }} right={{ x: 60, y: 20 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={4} y={28} />

      <circle cx="29.5" cy="55" r="1" fill={OUTLINE} />
      <circle cx="36.5" cy="55" r="1" fill={OUTLINE} />
      {(mood === 'neutral' || mood === 'warm') && (
        <path d="M28,58.5 Q30.5,61.5 33,59 Q35.5,61.5 38,58.5" {...line} strokeWidth="1.3" />
      )}
      {mood === 'cold' && <path d="M29,61.5 Q33,57.5 37,61.5" {...line} strokeWidth="1.3" />}
      {mood === 'frozen' && (
        <path d="M27,60 Q28.5,58 30,60 Q31.5,62 33,60 Q34.5,58 36,60 Q37.5,62 39,60" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="22" y1="49" x2="27" y2="49" {...line} />
          <line x1="39" y1="49" x2="44" y2="49" {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="24.5" cy="49" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="41.5" cy="49" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="25.1" cy="47.9" r="0.9" fill="white" />
          <circle cx="42.1" cy="47.9" r="0.9" fill="white" />
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: 44, w: 12, h: 10, rx: 4 }}
        leftX={18.5} rightX={35.5}
        leftTemple={[18.5, 49, 17, 47.5]}
        rightTemple={[47.5, 49, 49, 47.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 21, y1: 42.5, x2: 27, y2: 44.5 }}
        rightBrow={{ x1: 39, y1: 44.5, x2: 45, y2: 42.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 21.5, t: 46, r: 27.5, b: 52 }}
        rightBox={{ l: 38.5, t: 46, r: 44.5, b: 52 }}
      />

      <PetBlush mood={mood} leftCx={20.5} rightCx={45.5} cy={56} rx={3.5} ry={2.5} />

      <PetScarf mood={mood} x={17} y={63} width={32} knotCx={46} knotCy={69} small />
    </PetSvg>
  );
}
