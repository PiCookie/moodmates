/**
 * Pteranodon im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: ausgebreitete Flughäute, langer Kamm am Hinterkopf, spitzer
 * Schnabel.
 *
 * Schichten (hinten → vorne):
 *   Flügel → Kamm → Körper → Füße → Kopf → Schnabel → Gesicht → Schal
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Sonnenbrille + Wangenrouge
 *   neutral  8–22 °C  runde Augen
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

const PTERANODON_FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#c3d0da',
  neutral: '#f0a35e',
  warm:    '#f59a45',
};

const PTERANODON_LIGHT: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#e3ebf1',
  neutral: '#fbd9a8',
  warm:    '#ffd79a',
};

const PTERANODON_ACCENT: Record<Look, string> = {
  frozen:  '#7c9fe8',
  cold:    '#8199ad',
  neutral: '#d9543f',
  warm:    '#dc4a34',
};

export function PteranodonV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = PTERANODON_FUR[mood];
  const light  = PTERANODON_LIGHT[mood];
  const accent = PTERANODON_ACCENT[mood];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Flügel ── */}
      <path d="M25,46 C16,41 8,37 2,35 C4,45 4,54 2,63 C7,58 11,59 13,64 C16,59 20,60 23,65 L27,58 Z" fill={light} {...line} />
      <path d="M41,46 C50,41 58,37 64,35 C62,45 62,54 64,63 C59,58 55,59 53,64 C50,59 46,60 43,65 L39,58 Z" fill={light} {...line} />
      <path d="M25,46 C16,41 8,37 2,35 M41,46 C50,41 58,37 64,35" {...line} strokeWidth="3" />

      {/* ── Kamm ── */}
      <path d="M34,19 C43,12 52,9 63,10 C55,16 52,23 45,31 Z" fill={accent} {...line} />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M24,45 C19,54 20,69 27,73 L39,73 C46,69 47,54 42,45 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="7" ry="8" fill={light} />

      {/* ── Füße ── */}
      <ellipse cx="26.5" cy="74" rx="5.5" ry="3" fill={accent} {...line} />
      <ellipse cx="39.5" cy="74" rx="5.5" ry="3" fill={accent} {...line} />

      {/* ── Kopf ── */}
      <circle cx="33" cy="32" r="16" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 5, y: 18 }} right={{ x: 60, y: 26 }} />
      <PetSun mood={mood} cx={9} cy={12} />
      <PetSweat isHot={isHot} x={57} y={28} />

      {/* ── Schnabel ── */}
      <path d="M25,37 C27,33.5 39,33.5 41,37 C39,44 36,49 33,53 C30,49 27,44 25,37 Z" fill={accent} {...line} />

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="22.5" y1="29" x2="27.5" y2="29" {...line} />
          <line x1="38.5" y1="29" x2="43.5" y2="29" {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="25" cy="29" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="41" cy="29" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="25.6" cy="27.9" r="0.9" fill="white" />
          <circle cx="41.6" cy="27.9" r="0.9" fill="white" />
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: 24, w: 12, h: 10, rx: 4 }}
        leftX={19} rightX={35}
        leftTemple={[19, 29, 17.5, 27.5]}
        rightTemple={[47, 29, 48.5, 27.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 21.5, y1: 22.5, x2: 27.5, y2: 24.5 }}
        rightBrow={{ x1: 38.5, y1: 24.5, x2: 44.5, y2: 22.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 22, t: 26, r: 28, b: 32 }}
        rightBox={{ l: 38, t: 26, r: 44, b: 32 }}
      />

      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={36} rx={3.5} ry={2.5} />

      <PetScarf mood={mood} x={18} y={50} width={30} knotCx={44} knotCy={57} />
    </PetSvg>
  );
}
