/**
 * Delfin im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: Schnabel, sichelförmige Rückenflosse, heller Bauch.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../../shared';
import { WearContext } from '../../wear';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSnowflakes, PetWrapScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#6ea8dc',
  yellow: '#62a0d8',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#e3f3fb',
  yellow: '#e8f6fc',
};

export function DolphinV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M31,57 C31,66 37,72 45,73 C43,68 42,62 41,57" fill={fur} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={holding && flipper}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Sichelförmige Rückenflosse ── */}
      <path d="M29,28 C32,18 39,13 47,13 C43,18 42,26 45,33 Z" fill={fur} {...line} />

      {/* ── Körper mit Schnabel und Schwanzflosse in einem Umriss ── */}
      <path d="M2,52 C4,49 8,48 11,46 C12,33 20,26 30,26 C41,26 47,34 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,67.5 35,68 28,68 C19,68 13,63 10,57 C6,57 3,55 2,52 Z" fill={fur} {...line} />
      <path d="M11,56.5 C20,53 37,59 52,52 C48,63 39,67 28,67 C19,67 14,63 11,56.5 Z" fill={light} />

      {/* ── Schnabellinie als Mund ── */}
      {mood === 'neutral' && <path d="M3.5,52.5 C9,54 16,54.5 21,50.5" {...line} />}
      {mood === 'frozen' && <path d="M3.5,53 Q7,51 10,53 Q13,55 16,53 Q18,51.5 21,53.5" {...line} />}

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun cx={62} cy={9} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={40} eyeDx={7.5} mouthY={51} mouth={false} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <PetWrapScarf
        band="M37,29 C47,36 51,53 39,64"
        tail="M48,46 C54,47 57,52 56.5,59"
        fringe="M54,60.5 L52.5,64.5 M56.5,61.5 L56.5,66 M59,60.5 L60.5,64.5"
      />
      {/* Brustflosse zuletzt, damit sie über dem Schal liegt */}
      {flipper}
    </PetSvg>
  );
}
