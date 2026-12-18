/**
 * Bär im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: runder Kopf mit breiten Wangen, runde Ohren, helle Schnauze,
 * sitzt gemütlich mit den Vorderpfoten auf dem Bauch, sichtbare Sohlen.
 *
 * Schichten (hinten → vorne):
 *   Ohren → Körper → Hinterbeine → Arme → Kopf → Gesicht → Schal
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

const BAER_FUR: Record<Look, string> = {
  frozen:  '#c8d8e8',
  cold:    '#c2ab90',
  neutral: '#a06c42',
  warm:    '#a9682f',
};

// Schnauze, Bauch und Sohlen
const BAER_LIGHT: Record<Look, string> = {
  frozen:  '#e4eef8',
  cold:    '#e3d5bd',
  neutral: '#dcb588',
  warm:    '#e8bb80',
};

export function BearV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur   = BAER_FUR[mood];
  const light = BAER_LIGHT[mood];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Ohren ── */}
      {[18.5, 47.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="23" r="6.5" fill={fur} {...line} />
          <circle cx={cx} cy="23" r="3.2" fill={light} />
        </g>
      ))}

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M20,48 C14,55 13,66 16,72 C18,75 22,75 26,75 L40,75 C44,75 48,75 50,72 C53,66 52,55 46,48 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="64" rx="10" ry="9" fill={light} />

      {/* ── Hinterbeine mit Sohlen ── */}
      {[15, 51].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="8" ry="7" fill={fur} {...line} />
          <ellipse cx={cx} cy="71.8" rx="4.2" ry="3.4" fill={light} />
          {[-3.6, 0, 3.6].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 65.8 : 66.8} r="1.4" fill={light} />
          ))}
        </g>
      ))}

      {/* ── Arme auf dem Bauch ── */}
      <ellipse cx="23.5" cy="62" rx="4.5" ry="8" fill={fur} {...line} transform="rotate(-28 23.5 62)" />
      <ellipse cx="42.5" cy="62" rx="4.5" ry="8" fill={fur} {...line} transform="rotate(28 42.5 62)" />

      {/* ── Kopf mit breiten Wangen ── */}
      <path d="M33,19 C45,19 52,27 52,36 C52,47 44,53 33,53 C22,53 14,47 14,36 C14,27 21,19 33,19 Z" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 5, y: 14 }} right={{ x: 61, y: 17 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} y={18} />

      {/* ── Schnauze und Nase ── */}
      <ellipse cx="33" cy="43.5" rx="10" ry="7.5" fill={light} />
      <path d="M29.5,39.5 Q33,37.5 36.5,39.5 Q35.5,42.8 33,43 Q30.5,42.8 29.5,39.5 Z" fill={OUTLINE} />
      <line x1="33" y1="43" x2="33" y2="45.5" {...line} strokeWidth="1.3" />

      {/* ── Mund ── */}
      {(mood === 'neutral' || mood === 'warm') && (
        <path d="M28,45 Q30.5,48 33,45.5 Q35.5,48 38,45" {...line} strokeWidth="1.3" />
      )}
      {mood === 'cold' && <path d="M29,48 Q33,44 37,48" {...line} strokeWidth="1.3" />}
      {mood === 'frozen' && (
        <path d="M27,46.5 Q28.5,44.5 30,46.5 Q31.5,48.5 33,46.5 Q34.5,44.5 36,46.5 Q37.5,48.5 39,46.5" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="21.0" y1="34" x2="26.0" y2="34" {...line} />
          <line x1="40.0" y1="34" x2="45.0" y2="34" {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="23.5" cy="34" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="42.5" cy="34" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="24.1" cy="32.9" r="0.9" fill="white" />
          <circle cx="43.1" cy="32.9" r="0.9" fill="white" />
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: 29, w: 12, h: 10, rx: 4 }}
        leftX={17.5} rightX={36.5}
        leftTemple={[17.5, 34, 16.0, 32.5]}
        rightTemple={[48.5, 34, 50.0, 32.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 20.0, y1: 27.5, x2: 26.0, y2: 29.5 }}
        rightBrow={{ x1: 40.0, y1: 29.5, x2: 46.0, y2: 27.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 20.5, t: 31, r: 26.5, b: 37 }}
        rightBox={{ l: 39.5, t: 31, r: 45.5, b: 37 }}
      />

      <PetBlush mood={mood} leftCx={20} rightCx={46} cy={42} rx={3.5} ry={2.5} />

      <PetScarf mood={mood} x={16} y={50} width={34} knotCx={46} knotCy={57} />
    </PetSvg>
  );
}
