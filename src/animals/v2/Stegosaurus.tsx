/**
 * Stegosaurus im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: Seitenansicht mit großen Platten entlang des gewölbten Rückens
 * (Hauptmerkmal), Stachelschwanz, kleiner tief sitzender Kopf.
 *
 * Schichten (hinten → vorne):
 *   Platten → Stacheln → hintere Beine → Körper mit Schwanz und vorderen Beinen → Kopf → Gesicht → Schal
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

const STEGOSAURUS_FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#a3cc62',
  yellow: '#bcc653',
};

const STEGOSAURUS_LIGHT: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#e3f1bd',
  yellow: '#f6eeb0',
};

const STEGOSAURUS_ACCENT: Record<Shade, string> = {
  blue:   '#7c9fe8',
  own:    '#ee8a3c',
  yellow: '#ea6a32',
};

const IVORY = '#f8f1de';

export function StegosaurusV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = STEGOSAURUS_FUR[tint];
  const light  = STEGOSAURUS_LIGHT[tint];
  const accent = STEGOSAURUS_ACCENT[tint];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} viewBoxWidth={80}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Rückenplatten ── */}
      {[[24, 34, -38], [34.5, 27, -12], [46, 27, 14], [55, 36, 46]].map(([x, y, angle]) => (
        <path
          key={x}
          d="M0,-12 L8,-3 L5,8 L-5,8 L-8,-3 Z"
          transform={`translate(${x} ${y}) rotate(${angle})`}
          fill={accent}
          {...line}
        />
      ))}

      {/* ── Zwei große Schwanzstacheln ── */}
      <path d="M66.8,52 L66,39.5 L72.2,52 Z M71.2,52 L78,38.8 L77.2,52 Z" fill={IVORY} {...line} strokeWidth="1.2" />

      {/* ── Hintere Beine (leicht schattiert) ── */}
      {['M19,56 L19,71 C19,75 27,75 27,71 L27,56 Z', 'M40,56 L40,71 C40,75 48,75 48,71 L48,56 Z'].map((d) => (
        <g key={d}>
          <path d={d} fill={fur} />
          <path d={d} fill={OUTLINE} opacity="0.2" />
          <path d={d} {...line} />
        </g>
      ))}

      {/* ── Körper, Schwanz und vordere Beine in einem Umriss ── */}
      <path
        d="M16,53 C17,38 28,31 40,31 C50,31 55,37 58,44 C62,48 68,53 74,49 C77,47 79,49 77,52 C72,61 65,66 55,64 L55,73 C55,78 45,78 45,73 L45,64 C42,65 38,65 35,64 L35,73 C35,78 25,78 25,73 L25,64 C19,63 16,58 16,53 Z"
        fill={fur}
        {...line}
      />
      <ellipse cx="40" cy="57" rx="12" ry="5.5" fill={light} />
      {[30, 50].map((cx) => (
        <g key={cx}>
          {[-2.5, 0, 2.5].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy="74.6" rx="1.1" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* Schal hochkant um den Hals, unter dem Kopf */}
      <g transform="rotate(90 28.5 50)">
        <PetScarf turned={90} x={13.5} y={45.5} width={30} knotCx={41.5} knotCy={50} small />
      </g>

      {/* ── Kopf mit Schnauze ── */}
      <ellipse cx="18" cy="45" rx="15" ry="13.5" fill={fur} {...line} />
      <ellipse cx="17" cy="52" rx="10" ry="5.5" fill={light} />

      <PetSnowflakes left={{ x: 6, y: 18 }} right={{ x: 73, y: 18 }} />
      <PetSun cx={69} cy={12} />

      <circle cx="14" cy="49.5" r="1" fill={OUTLINE} />
      <circle cx="20" cy="49.5" r="1" fill={OUTLINE} />
      {mood === 'neutral' && (
        <path d="M12,52.5 Q14.5,55.5 17,53 Q19.5,55.5 22,52.5" {...line} strokeWidth="1.3" />
      )}
      {mood === 'frozen' && (
        <path d="M11,54 Q12.5,52 14,54 Q15.5,56 17,54 Q18.5,52 20,54 Q21.5,56 23,54" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {eyesOpen(mood) && blinking && (
        <>
          <line x1="9" y1="42" x2="14" y2="42" {...line} />
          <line x1="22" y1="42" x2="27" y2="42" {...line} />
        </>
      )}
      {((eyesOpen(mood) && !blinking)) && (
        <>
          <ellipse cx="11.5" cy="42" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="24.5" cy="42" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="12.1" cy="40.9" r="0.9" fill="white" />
          <circle cx="25.1" cy="40.9" r="0.9" fill="white" />
        </>
      )}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 8.5, t: 39, r: 14.5, b: 45 }}
        rightBox={{ l: 21.5, t: 39, r: 27.5, b: 45 }}
      />

      <PetBlush mood={mood} leftCx={8} rightCx={28.5} cy={49} rx={3.5} ry={2.5} />

    </PetSvg>
  );
}
