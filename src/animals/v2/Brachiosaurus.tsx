/**
 * Brachiosaurus im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: sehr langer Hals (Hauptmerkmal), kleiner Kopf mit Höcker,
 * großer Körper, Flecken.
 *
 * Schichten (hinten → vorne):
 *   Schwanz → Körper mit Hals → Hinterbeine → Vorderbeine → Flecken → Kopf → Gesicht → Schal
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

const BRACHIOSAURUS_FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#c0cddc',
  neutral: '#8ea6e0',
  warm:    '#a7a2d6',
};

const BRACHIOSAURUS_LIGHT: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#e2e9f1',
  neutral: '#dbe4fa',
  warm:    '#f4e2e4',
};

const BRACHIOSAURUS_ACCENT: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#94a6bd',
  neutral: '#6a82c4',
  warm:    '#c77f9c',
};

const IVORY = '#f8f1de';

export function BrachiosaurusV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = BRACHIOSAURUS_FUR[mood];
  const light  = BRACHIOSAURUS_LIGHT[mood];
  const accent = BRACHIOSAURUS_ACCENT[mood];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanz ── */}
      <path d="M49,61 C55,64 60,61 63,54 C65,66 59,74 48,72 Z" fill={fur} {...line} />

      {/* ── Körper und langer Hals in einem Umriss (oben offen, der Kopf deckt ihn ab) ── */}
      <path
        d="M26,26 C27,39 27,48 19,55 C12,61 12,70 17,74 L49,74 C54,70 54,61 47,55 C39,48 39,39 40,26"
        fill={fur}
        {...line}
      />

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
          <path d={`M${x},63 L${x},72 C${x},78 ${x + 10},78 ${x + 10},72 L${x + 10},63`} fill={fur} {...line} />
          {[2.5, 5, 7.5].map((dx) => (
            <ellipse key={dx} cx={x + dx} cy="74.2" rx="1.1" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* ── Flecken ── */}
      <circle cx="35" cy="44" r="2.2" fill={accent} />
      <circle cx="30.5" cy="50" r="1.6" fill={accent} />
      <circle cx="37" cy="54" r="2" fill={accent} />

      {/* ── Kopf mit Höcker ── */}
      <circle cx="33" cy="10" r="5" fill={fur} {...line} />
      <ellipse cx="33" cy="21" rx="15" ry="12.5" fill={fur} {...line} />
      <ellipse cx="33" cy="27.5" rx="9" ry="5" fill={light} />

      <PetSnowflakes mood={mood} left={{ x: 5, y: 40 }} right={{ x: 60, y: 36 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={6} y={30} />

      <circle cx="31" cy="25" r="1" fill={OUTLINE} />
      <circle cx="35" cy="25" r="1" fill={OUTLINE} />
      {(mood === 'neutral' || mood === 'warm') && (
        <path d="M28,27.5 Q30.5,30.5 33,28 Q35.5,30.5 38,27.5" {...line} strokeWidth="1.3" />
      )}
      {mood === 'cold' && <path d="M29,30.5 Q33,26.5 37,30.5" {...line} strokeWidth="1.3" />}
      {mood === 'frozen' && (
        <path d="M27,29 Q28.5,27 30,29 Q31.5,31 33,29 Q34.5,27 36,29 Q37.5,31 39,29" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="24" y1="19" x2="29" y2="19" {...line} />
          <line x1="37" y1="19" x2="42" y2="19" {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="26.5" cy="19" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="39.5" cy="19" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="27.1" cy="17.9" r="0.9" fill="white" />
          <circle cx="40.1" cy="17.9" r="0.9" fill="white" />
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: 14, w: 10, h: 10, rx: 4 }}
        leftX={21.5} rightX={34.5}
        leftTemple={[21.5, 19, 20, 17.5]}
        rightTemple={[44.5, 19, 46, 17.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 23, y1: 12.5, x2: 29, y2: 14.5 }}
        rightBrow={{ x1: 37, y1: 14.5, x2: 43, y2: 12.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 23.5, t: 16, r: 29.5, b: 22 }}
        rightBox={{ l: 36.5, t: 16, r: 42.5, b: 22 }}
      />

      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={25} rx={3.5} ry={2.5} />

      <PetScarf mood={mood} x={22} y={37} width={22} knotCx={43} knotCy={44} small />
    </PetSvg>
  );
}
