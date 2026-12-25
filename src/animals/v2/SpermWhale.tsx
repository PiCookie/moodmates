/**
 * Pottwal im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: riesiger kastenförmiger Kopf, faltige Haut, Fontäne.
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
  own:    '#7f7f9c',
  yellow: '#8a7f94',
};

export function SpermWhaleV2({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];

  // Unter einer Kopfbedeckung bleibt die Fontäne weg, sie ragte sonst darüber hinaus
  const covered = useContext(WearContext).outfit?.head !== undefined;

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M35,58 C36,66 41,71 48,71 C47,66 45,62 44,57" fill={fur} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={holding && flipper}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Fontäne ── */}
      {warm && !covered && (
        <>
          <path d="M23,24 C22,18 18,15 14,18 M23,24 L23,11 M23,24 C24,18 28,15 32,18" {...line} strokeWidth="4.6" />
          <path d="M23,24 C22,18 18,15 14,18 M23,24 L23,11 M23,24 C24,18 28,15 32,18" stroke="#8fd3f4" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {/* ── Kastenförmiger Riesenkopf, Körper und Schwanzflosse in einem Umriss ── */}
      <path d="M5,35 C5,27 10,23.5 19,23.5 L33,24 C43,25 47,34 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,68 35,69 28,69 C15,69 5,59 5,44 L5,35 Z" fill={fur} {...line} />

      {/* ── Falten ── */}
      <path d="M44,44 Q47,47 46,51 M48,49 Q50,51 49.5,54 M43,55 Q45,57 44,60" {...line} strokeWidth="0.9" opacity="0.45" />

      <PetSnowflakes left={{ x: -1, y: 30 }} right={{ x: 59, y: 9 }} />
      <PetSun cx={62} cy={9} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={38} eyeDx={7.5} mouthY={49} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={47} rx={3} ry={2.2} />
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
