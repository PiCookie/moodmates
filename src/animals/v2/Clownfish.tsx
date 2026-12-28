/**
 * Clownfisch im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: oranger Körper mit weißen, dunkel umrandeten Streifen, runde Flossen.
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
  own:    '#fb8a2c',
  yellow: '#f97a18',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fffaf0',
  yellow: '#fff6e4',
};

export function ClownfishV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M36,49 C43,48 46,52 45,58 C39,60 35,56 36,49 Z" fill={fur} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={holding && flipper}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Rücken-, Bauch- und Schwanzflosse ── */}
      <path d="M50,41 C54,35 59,32 63,33 C66,40 66,52 63,59 C59,60 54,57 50,51 Z M19,28 C23,16 35,13 45,20 C43,23 44,27 47,30 Z M23,64 C25,73 35,77 43,72 C40,69 40,66 42,63 Z" fill={fur} {...line} />

      {/* ── Körper mit weißen, dunkel umrandeten Streifen ── */}
      <path d="M7,46 C7,32 17,24 30,24 C44,24 54,34 54,46 C54,58 44,68 30,68 C17,68 7,60 7,46 Z" fill={fur} />
      <path d="M37,25.2 C42,34 42,58 37,67 C39.5,66.5 41.5,65.8 43.5,65 C49,56 49,36 43.5,27 C41.5,26 39.5,25.6 37,25.2 Z M50,34 C51.5,40 51.5,52 50,58 C52.5,55 54,50.5 54,46 C54,41.5 52.5,37 50,34 Z" fill={light} {...line} />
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
