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
 *   warm    ≥ 22 °C  Wangenrouge
 *   neutral  8–22 °C  runde Augen, entspanntes Lächeln
 *   cold     0–8 °C  besorgte Augen, Schal, Schneeflocken, Zittern
 *   frozen    < 0 °C  X-Augen, Eiszapfen, Schal, starkes Zittern
 */

import type { Shade, AnimalProps } from '../../shared';
import { OUTLINE, eyesOpen } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
  PetFrozenEyes, 
} from '../../petParts';

const BRACHIOSAURUS_FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#8ea6e0',
  yellow: '#a7a2d6',
};

const BRACHIOSAURUS_LIGHT: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#dbe4fa',
  yellow: '#f4e2e4',
};

const BRACHIOSAURUS_ACCENT: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#6a82c4',
  yellow: '#c77f9c',
};

const IVORY = '#f8f1de';

export function BrachiosaurusV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = BRACHIOSAURUS_FUR[tint];
  const light  = BRACHIOSAURUS_LIGHT[tint];
  const accent = BRACHIOSAURUS_ACCENT[tint];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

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

      <PetSnowflakes left={{ x: 5, y: 40 }} right={{ x: 60, y: 36 }} />
      <PetSun />

      <circle cx="31" cy="25" r="1" fill={OUTLINE} />
      <circle cx="35" cy="25" r="1" fill={OUTLINE} />
      {mood === 'neutral' && (
        <path d="M28,27.5 Q30.5,30.5 33,28 Q35.5,30.5 38,27.5" {...line} strokeWidth="1.3" />
      )}
      {mood === 'frozen' && (
        <path d="M27,29 Q28.5,27 30,29 Q31.5,31 33,29 Q34.5,27 36,29 Q37.5,31 39,29" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {eyesOpen(mood) && blinking && (
        <>
          <line x1="24" y1="19" x2="29" y2="19" {...line} />
          <line x1="37" y1="19" x2="42" y2="19" {...line} />
        </>
      )}
      {((eyesOpen(mood) && !blinking)) && (
        <>
          <ellipse cx="26.5" cy="19" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="39.5" cy="19" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="27.1" cy="17.9" r="0.9" fill="white" />
          <circle cx="40.1" cy="17.9" r="0.9" fill="white" />
        </>
      )}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 23.5, t: 16, r: 29.5, b: 22 }}
        rightBox={{ l: 36.5, t: 16, r: 42.5, b: 22 }}
      />

      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={25} rx={3.5} ry={2.5} />

      <PetScarf x={22} y={37} width={22} knotCx={43} knotCy={44} small />
    </PetSvg>
  );
}
