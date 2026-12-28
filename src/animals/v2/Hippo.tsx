/**
 * Nilpferd im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: sehr breite Schnauze, winzige Ohren, zwei Zähnchen, sichtbare Sohlen.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE, PINK } from '../../shared';
import { Face, FrontLegs, IVORY, line } from './shared';
import { isHatted } from '../../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#a9a3bd',
  yellow: '#b09bb4',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#ddd6e8',
  yellow: '#ecd9e2',
};

const MUZZLE: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#c6bdd4',
  yellow: '#d7bdcd',
};

export function HippoV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const muzzle = MUZZLE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M19,48 C12,56 12,69 19,75 L47,75 C54,69 54,56 47,48 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="65" rx="10.5" ry="8.5" fill={light} />

      {/* ── Hinterbeine mit Sohlen ── */}
      {[15, 51].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="8" ry="7" fill={fur} {...line} />
          <ellipse cx={cx} cy="71.5" rx="4.6" ry="3.6" fill={muzzle} />
          {[-3.5, 0, 3.5].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy={dx === 0 ? 65.4 : 66.3} rx="1.2" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}

      <FrontLegs fur={fur} top={60} />

      {/* ── Kleine Ohren ── */}
      {!hatted && [19, 47].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="19" rx="5" ry="5.5" fill={fur} {...line} />
          <ellipse cx={cx} cy="19" rx="2.4" ry="2.9" fill={PINK} />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={13} y={52.5} width={40} knotCx={50} knotCy={59.5} />

      {/* ── Kopf und breite Schnauze in einem Umriss ── */}
      <path d="M33,17 C43,17 49,23 49,33 C49,35 49,36 49.5,37 C55,39 57,43 56,48 C54,55 45,57 33,57 C21,57 12,55 10,48 C9,43 11,39 16.5,37 C17,36 17,35 17,33 C17,23 23,17 33,17 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="46.5" rx="20" ry="9" fill={muzzle} />
      {[25, 41].map((cx) => (
        <ellipse key={cx} cx={cx} cy="41.5" rx="1.8" ry="1.3" fill={OUTLINE} opacity="0.75" />
      ))}

      {/* ── Zwei Zähnchen ── */}
      {mood === 'neutral' && (
        <path d="M27.5,49.5 L27.5,53 Q29,54.5 30.5,53 L30.5,50.5 M35.5,50.5 L35.5,53 Q37,54.5 38.5,53 L38.5,49.5" fill="white" {...line} strokeWidth="1" />
      )}

      <PetSnowflakes left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={29} eyeDx={8} mouthY={48.5} />
      <PetBlush mood={mood} leftCx={16} rightCx={50} cy={47} rx={3.5} ry={2.5} />
    </PetSvg>
  );
}
