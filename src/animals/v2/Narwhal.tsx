/**
 * Narwal im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: langer gedrehter Stoßzahn als Nase, gefleckter Rücken.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../../shared';
import { WearContext } from '../../wear';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSnowflakes, PetWrapScarf, PetBlush,
} from '../../petParts';
import { Face, IVORY, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#9fb6d1',
  yellow: '#a9b9cc',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#eef3f8',
  yellow: '#f7f3ec',
};

const SPOT: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#6f87a8',
  yellow: '#7b8ba3',
};

export function NarwhalV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const spot = SPOT[tint];

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M33,57 C34,65 40,71 48,71 C46,66 44,61 43,56" fill={fur} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={<>
      {/* ── Langer gedrehter Stoßzahn, sitzt als Nase mittig im Gesicht und liegt vor der Brille ── */}
      <path d="M22.9,48.6 L0,45 L23.1,43.4 Q24.8,46 22.9,48.6 Z" fill={IVORY} {...line} strokeWidth="1.2" />
      <path d="M18.6,47.4 L15.9,44.1 M14.7,46.8 L12.0,44.3 M10.8,46.3 L8.1,44.5 M6.9,45.8 L4.1,44.7" {...line} strokeWidth="0.9" />
      {holding && flipper}
    </>}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Körper und Schwanzflosse in einem Umriss ── */}
      <path d="M6,46 C6,32 17,25 29,25 C40,25 47,34 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,68 35,69 28,69 C15,69 6,60 6,46 Z" fill={fur} {...line} />
      <path d="M8,54 C18,59 40,59 53,50 C51,62 41,68 28,68 C18,68 11,62 8,54 Z" fill={light} />
      <g fill={spot}>
        <ellipse cx="32" cy="29" rx="2.2" ry="1.7" />
        <ellipse cx="41" cy="34" rx="1.8" ry="1.5" />
        <ellipse cx="46" cy="47" rx="2.4" ry="2" />
        <ellipse cx="39" cy="44" rx="1.2" ry="1" />
        <ellipse cx="55" cy="45" rx="1.2" ry="1.6" />
      </g>

      <PetSnowflakes left={{ x: -1, y: 34 }} right={{ x: 59, y: 9 }} />
      <PetSun cx={62} cy={9} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={40} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <PetWrapScarf
        band="M37,27.5 C48,35 52,53 40,65"
        tail="M48,46 C54,47 57,52 56.5,59"
        fringe="M54,60.5 L52.5,64.5 M56.5,61.5 L56.5,66 M59,60.5 L60.5,64.5"
      />
      {/* Brustflosse zuletzt, damit sie über dem Schal liegt */}
      {flipper}
    </PetSvg>
  );
}
