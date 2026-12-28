/**
 * Blauwal im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: mächtiger Körper, Kehlfurchen am Bauch, Wasserfontäne.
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
  own:    '#4f86c6',
  yellow: '#477cbd',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#cfe6f6',
  yellow: '#d8ecf7',
};

export function BlueWhaleV2({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];

  // Unter einer Kopfbedeckung bleibt die Fontäne weg, sie ragte sonst darüber hinaus
  const covered = useContext(WearContext).outfit?.head !== undefined;

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M33,57 C34,65 40,71 48,71 C46,66 44,61 43,56" fill={fur} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={holding && flipper}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Wasserfontäne ── */}
      {warm && !covered && (
        <>
          <path d="M28,23 C27,17 23,14 19,17 M28,23 L28,10 M28,23 C29,17 33,14 37,17" {...line} strokeWidth="4.6" />
          <path d="M28,23 C27,17 23,14 19,17 M28,23 L28,10 M28,23 C29,17 33,14 37,17" stroke="#8fd3f4" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {/* ── Mächtiger Körper mit Schwanzflosse in einem Umriss ── */}
      <path d="M6,46 C6,31 16,23 29,23 C40,23 47,33 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,68 35,69 28,69 C15,69 6,60 6,46 Z" fill={fur} {...line} />
      <path d="M7,52 C18,58 40,59 54,49 C52,62 41,68 28,68 C18,68 10,62 7,52 Z" fill={light} />
      <path d="M12,59 C22,63 38,63 48,58 M18,64 C25,66 35,66 41,64" {...line} strokeWidth="0.9" opacity="0.45" />

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun cx={62} cy={9} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={40} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <PetWrapScarf
        band="M37,26.5 C48,34 52,53 40,65"
        tail="M48,46 C54,47 57,52 56.5,59"
        fringe="M54,60.5 L52.5,64.5 M56.5,61.5 L56.5,66 M59,60.5 L60.5,64.5"
      />
      {/* Brustflosse zuletzt, damit sie über dem Schal liegt */}
      {flipper}
    </PetSvg>
  );
}
