/**
 * Eisbär im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: lange breite Schnauze mit großer schwarzer Nase (Hauptmerkmal),
 * kleine Ohren, birnenförmiger Körper auf kräftigen Vorderbeinen mit Krallen.
 *
 * Schichten (hinten → vorne):
 *   Ohren → Körper → Hinterpfoten → Vorderbeine → Kopf → Gesicht → Schal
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

const EISBEAR_FUR: Record<Look, string> = {
  frozen:  '#b9d6fb',
  cold:    '#d3e4fb',
  neutral: '#eef4fa',
  warm:    '#fbf0da',
};

const EISBEAR_MUZZLE: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#eef5ff',
  neutral: '#ffffff',
  warm:    '#fffaf0',
};

// Innenohren
const EISBEAR_SHADE: Record<Look, string> = {
  frozen:  '#8fb4ee',
  cold:    '#a9bfdc',
  neutral: '#c3d0de',
  warm:    '#e6c7a8',
};

export function PolarBearV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = EISBEAR_FUR[mood];
  const muzzle = EISBEAR_MUZZLE[mood];
  const shade  = EISBEAR_SHADE[mood];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Ohren ── */}
      {[20, 46].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="22" r="5" fill={fur} {...line} />
          <circle cx={cx} cy="22" r="2.4" fill={shade} />
        </g>
      ))}

      {/* ── Körper (birnenförmig) ── */}
      <path d="M22,49 C15,55 9,65 12,72 C14,75.5 20,75 24,75 L42,75 C46,75 52,75.5 54,72 C57,65 51,55 44,49 Z" fill={fur} {...line} />

      {/* ── Hinterpfoten ── */}
      <ellipse cx="14" cy="72.5" rx="7.5" ry="4" fill={fur} {...line} />
      <ellipse cx="52" cy="72.5" rx="7.5" ry="4" fill={fur} {...line} />

      {/* ── Vorderbeine mit breiten Tatzen ── */}
      <path d="M23,57 L22,70 C18,73 19,77 25,77 C31,77 33,74 31.5,69 L31.5,61" fill={fur} {...line} />
      <path d="M43,57 L44,70 C48,73 47,77 41,77 C35,77 33,74 34.5,69 L34.5,61" fill={fur} {...line} />
      {[22.5, 25.5, 28.5, 37.5, 40.5, 43.5].map((x) => (
        <line key={x} x1={x} y1="74.5" x2={x} y2="76.5" {...line} strokeWidth="1" />
      ))}

      {/* ── Kopf ── */}
      <path d="M33,18 C42,18 47,23 48,31 C49,36 51,38 51,43 C51,50 43,54 33,54 C23,54 15,50 15,43 C15,38 17,36 18,31 C19,23 24,18 33,18 Z" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 5, y: 13 }} right={{ x: 61, y: 16 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} y={18} />

      {/* ── Lange Schnauze mit großer Nase ── */}
      <path d="M33,33 C38,33 39,37 42,40 C46,45.5 43,52 33,52 C23,52 20,45.5 24,40 C27,37 28,33 33,33 Z" fill={muzzle} />
      <path d="M28,39 C29.5,36.5 36.5,36.5 38,39 C37.5,43 35.5,44.5 33,44.5 C30.5,44.5 28.5,43 28,39 Z" fill={OUTLINE} />
      <ellipse cx="31" cy="39" rx="1.4" ry="0.9" fill="white" opacity="0.35" />
      <line x1="33" y1="44.5" x2="33" y2="47" {...line} strokeWidth="1.3" />

      {/* ── Mund ── */}
      {(mood === 'neutral' || mood === 'warm') && (
        <path d="M28,46.5 Q30.5,49.5 33,47.0 Q35.5,49.5 38,46.5" {...line} strokeWidth="1.3" />
      )}
      {mood === 'cold' && <path d="M29,49.5 Q33,45.5 37,49.5" {...line} strokeWidth="1.3" />}
      {mood === 'frozen' && (
        <path d="M27,48.0 Q28.5,46.0 30,48.0 Q31.5,50.0 33,48.0 Q34.5,46.0 36,48.0 Q37.5,50.0 39,48.0" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="21.0" y1="32" x2="26.0" y2="32" {...line} />
          <line x1="40.0" y1="32" x2="45.0" y2="32" {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="23.5" cy="32" rx="2" ry="2.5" fill={OUTLINE} />
          <ellipse cx="42.5" cy="32" rx="2" ry="2.5" fill={OUTLINE} />
          <circle cx="24.1" cy="30.9" r="0.9" fill="white" />
          <circle cx="43.1" cy="30.9" r="0.9" fill="white" />
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: 27, w: 12, h: 10, rx: 4 }}
        leftX={17.5} rightX={36.5}
        leftTemple={[17.5, 32, 16.0, 30.5]}
        rightTemple={[48.5, 32, 50.0, 30.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 20.0, y1: 25.5, x2: 26.0, y2: 27.5 }}
        rightBrow={{ x1: 40.0, y1: 27.5, x2: 46.0, y2: 25.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 20.5, t: 29, r: 26.5, b: 35 }}
        rightBox={{ l: 39.5, t: 29, r: 45.5, b: 35 }}
      />

      <PetBlush mood={mood} leftCx={20.5} rightCx={45.5} cy={41} rx={3.5} ry={2.5} />

      <PetScarf mood={mood} x={16} y={51} width={34} knotCx={46} knotCy={58} />
    </PetSvg>
  );
}
