/**
 * Triceratops im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: großer runder Nackenschild, zwei lange Stirnhörner und ein kleines
 * Nasenhorn, Schnabelmaul, stämmige Beine.
 *
 * Schichten (hinten → vorne):
 *   Schild → Schwanz → Körper → Hinterbeine → Vorderbeine → Kopf → Hörner → Gesicht → Schal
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

const TRICERATOPS_FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#bccfd6',
  neutral: '#63b7a6',
  warm:    '#86bd80',
};

const TRICERATOPS_LIGHT: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#dfeaee',
  neutral: '#cdeee2',
  warm:    '#eef0c2',
};

const TRICERATOPS_ACCENT: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#90a8b4',
  neutral: '#3f9484',
  warm:    '#e39a45',
};

const IVORY = '#f8f1de';

export function TriceratopsV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = TRICERATOPS_FUR[mood];
  const light  = TRICERATOPS_LIGHT[mood];
  const accent = TRICERATOPS_ACCENT[mood];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Nackenschild mit Höckern ── */}
      <ellipse cx="33" cy="30" rx="25" ry="21" fill={accent} {...line} />
      {[165, 195, 225, 255, 285, 315, 345, 15].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return <circle key={angle} cx={33 + 21 * Math.cos(rad)} cy={30 + 17 * Math.sin(rad)} r="2" fill={light} />;
      })}

      {/* ── Schwanz ── */}
      <path d="M52,62 C58,63 62,60 63,54 C67,64 63,73 54,73 Z" fill={fur} {...line} />

      {/* ── Körper ── */}
      <path d="M20,48 C13,56 12,68 17,74 L49,74 C54,68 53,56 46,48 Z" fill={fur} {...line} />

      {/* ── Hinterbeine: seitlich nach vorn gestreckt, Sohlen mit Zehennägeln ── */}
      {[13.5, 52.5].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="8.5" ry="7" fill={fur} {...line} />
          <ellipse cx={cx} cy="71.5" rx="5" ry="3.8" fill={light} />
          {[-3.5, 0, 3.5].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy={dx === 0 ? 65.3 : 66.2} rx="1.2" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* ── Vorderbeine mit Zehennägeln ── */}
      {[20, 36].map((x) => (
        <g key={x}>
          <path d={`M${x},60 L${x},72 C${x},78 ${x + 10},78 ${x + 10},72 L${x + 10},60`} fill={fur} {...line} />
          {[2.5, 5, 7.5].map((dx) => (
            <ellipse key={dx} cx={x + dx} cy="74.2" rx="1.1" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* ── Kopf mit Schnabel ── */}
      <path d="M33,19 C43,19 49,26 49,36 C49,49 42,56 33,56 C24,56 17,49 17,37 C17,26 23,19 33,19 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="50" rx="9.5" ry="5" fill={light} />

      {/* ── Hörner ── */}
      <path d="M20,29 C17,21 15,14 15,7 C21,11 26,17 28,22 Z" fill={IVORY} {...line} />
      <path d="M46,29 C49,21 51,14 51,7 C45,11 40,17 38,22 Z" fill={IVORY} {...line} />
      <path d="M29.5,43 Q32,39 33,33 Q34,39 36.5,43 Q33,45 29.5,43 Z" fill={IVORY} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 8 }} right={{ x: 62, y: 10 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={2} y={34} />

      {(mood === 'neutral' || mood === 'warm') && (
        <path d="M28,49 Q30.5,52 33,49.5 Q35.5,52 38,49" {...line} strokeWidth="1.3" />
      )}
      {mood === 'cold' && <path d="M29,52 Q33,48 37,52" {...line} strokeWidth="1.3" />}
      {mood === 'frozen' && (
        <path d="M27,50.5 Q28.5,48.5 30,50.5 Q31.5,52.5 33,50.5 Q34.5,48.5 36,50.5 Q37.5,52.5 39,50.5" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="22" y1="34" x2="27" y2="34" {...line} />
          <line x1="39" y1="34" x2="44" y2="34" {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="24.5" cy="34" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="41.5" cy="34" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="25.1" cy="32.9" r="0.9" fill="white" />
          <circle cx="42.1" cy="32.9" r="0.9" fill="white" />
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: 29, w: 12, h: 10, rx: 4 }}
        leftX={18.5} rightX={35.5}
        leftTemple={[18.5, 34, 17, 32.5]}
        rightTemple={[47.5, 34, 49, 32.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 21, y1: 27.5, x2: 27, y2: 29.5 }}
        rightBrow={{ x1: 39, y1: 29.5, x2: 45, y2: 27.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 21.5, t: 31, r: 27.5, b: 37 }}
        rightBox={{ l: 38.5, t: 31, r: 44.5, b: 37 }}
      />

      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={42} rx={3.5} ry={2.5} />

      <PetScarf mood={mood} x={17} y={55} width={32} knotCx={46} knotCy={62} />
    </PetSvg>
  );
}
