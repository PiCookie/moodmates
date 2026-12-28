/**
 * Doktorfisch im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: blauer Körper, dunkle Palettenzeichnung, gelbe Schwanzflosse.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../../shared';
import { eyesOpen } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSnowflakes, PetWrapScarf, PetBlush,
} from '../../petParts';
import { WearContext } from '../../wear';
import { Face, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#3f86e8',
  yellow: '#3577dc',
};

const DARK: Record<Shade, string> = {
  blue:   '#7f9bd8',
  own:    '#1d3261',
  yellow: '#1b2c55',
};

const TAIL: Record<Shade, string> = {
  blue:   '#e0ecff',
  own:    '#fbd12f',
  yellow: '#f8c51b',
};

export function BlueTangV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const dark = DARK[tint];
  const tail = TAIL[tint];

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M36,49 C43,48 46,52 45,58 C39,60 35,56 36,49 Z" fill={tail} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={holding && flipper}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Gelbe Schwanzflosse, blaue Rücken- und Bauchflosse ── */}
      <path d="M50,41 C54,36 59,31 64,30 C61,38 61,54 64,62 C59,61 54,56 50,51 Z" fill={tail} {...line} />
      <path d="M16,29 C22,16 40,15 50,31 Z M20,62 C26,74 42,77 50,61 Z" fill={dark} {...line} />

      {/* ── Körper mit Palettenzeichnung ── */}
      <path d="M7,46 C7,32 17,24 30,24 C44,24 54,34 54,46 C54,58 44,68 30,68 C17,68 7,60 7,46 Z" fill={fur} />
      <path d="M30,28 C43,27 52,35 52,46 C52,55 45,60 38,57 C45,53 45,45 41,41 C38,37 33,36 30,28 Z" fill={dark} />
      <path d="M7,46 C7,32 17,24 30,24 C44,24 54,34 54,46 C54,58 44,68 30,68 C17,68 7,60 7,46 Z" {...line} />

      <PetSnowflakes left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun cx={63} cy={12} />
      {!(eyesOpen(mood) && blinking) && [15.5, 30.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="40" rx="5.2" ry="5.6" fill="white" {...line} />
      ))}
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={40} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={49} rx={3} ry={2.2} />
      <PetWrapScarf
        band="M37,26 C47,33 51,54 39,66"
        tail="M48,46 C54,47 57,52 56.5,59"
        fringe="M54,60.5 L52.5,64.5 M56.5,61.5 L56.5,66 M59,60.5 L60.5,64.5"
      />
      {/* Brustflosse zuletzt, damit sie über dem Schal liegt */}
      {flipper}
    </PetSvg>
  );
}
