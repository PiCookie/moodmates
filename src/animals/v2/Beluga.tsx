/**
 * Beluga im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: weißer Wal mit rundem Stirnhöcker, ohne Rückenflosse.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../../shared';
import { WearContext } from '../../wear';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSnowflakes, PetWrapScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#cfe3fd',
  own:    '#f4f6fa',
  yellow: '#fcf6ec',
};

const SHADE: Record<Shade, string> = {
  blue:   '#b3d0fb',
  own:    '#dde5ef',
  yellow: '#f0e6d6',
};

export function BelugaV2({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const shade = SHADE[tint];

  // Unter einer Kopfbedeckung bleibt die Fontäne weg, sie ragte sonst darüber hinaus
  const covered = useContext(WearContext).outfit?.head !== undefined;

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M32,57 C32,66 38,72 46,72 C45,67 43,62 42,57" fill={fur} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={holding && flipper}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Wasserfontäne ── */}
      {warm && !covered && (
        <>
          <path d="M24,23 C23,17 19,14 15,17 M24,23 L24,9 M24,23 C25,17 29,14 33,17" {...line} strokeWidth="4.6" />
          <path d="M24,23 C23,17 19,14 15,17 M24,23 L24,9 M24,23 C25,17 29,14 33,17" stroke="#8fd3f4" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {/* ── Runder Stirnhöcker, Körper und Schwanzflosse in einem Umriss ── */}
      <path d="M6,49 C6,44 8,41 10,40 C9,28 17,21 27,21 C37,21 42,29 44,34 C48,36 50,39 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,68 35,69 28,69 C17,69 8,62 7,55 C6,53 6,51 6,49 Z" fill={fur} {...line} />
      <path d="M10,58 C19,63 39,63 52,54 C49,63 40,68 28,68 C19,68 13,64 10,58 Z" fill={shade} />
      <path d="M15,30 C17,26 21,24 26,23.5" stroke="white" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun cx={62} cy={9} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={39} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <PetWrapScarf
        band="M37,26 C48,34 52,53 40,65"
        tail="M48,46 C54,47 57,52 56.5,59"
        fringe="M54,60.5 L52.5,64.5 M56.5,61.5 L56.5,66 M59,60.5 L60.5,64.5"
      />
      {/* Brustflosse zuletzt, damit sie über dem Schal liegt */}
      {flipper}
    </PetSvg>
  );
}
