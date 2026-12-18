/**
 * Pottwal im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: riesiger kastenförmiger Kopf, faltige Haut, Fontäne.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#9ca3b4',
  neutral: '#7f7f9c',
  warm:    '#8a7f94',
};

export function SpermWhaleV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={66} />

      {/* ── Fontäne ── */}
      {mood === 'warm' && (
        <>
          <path d="M23,24 C22,18 18,15 14,18 M23,24 L23,11 M23,24 C24,18 28,15 32,18" {...line} strokeWidth="4.6" />
          <path d="M23,24 C22,18 18,15 14,18 M23,24 L23,11 M23,24 C24,18 28,15 32,18" stroke="#8fd3f4" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {/* ── Kastenförmiger Riesenkopf, Körper und Schwanzflosse in einem Umriss ── */}
      <path d="M5,35 C5,27 10,23.5 19,23.5 L33,24 C43,25 47,34 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,68 35,69 28,69 C15,69 5,59 5,44 L5,35 Z" fill={fur} {...line} />

      {/* ── Falten ── */}
      <path d="M44,44 Q47,47 46,51 M48,49 Q50,51 49.5,54 M43,55 Q45,57 44,60" {...line} strokeWidth="0.9" opacity="0.45" />

      {/* ── Brustflosse ── */}
      <path d="M35,58 C36,66 41,71 48,71 C47,66 45,62 44,57" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: -1, y: 30 }} right={{ x: 59, y: 9 }} />
      <PetSun mood={mood} cx={62} cy={9} />
      <PetSweat isHot={isHot} x={1} y={30} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={38} eyeDx={7.5} mouthY={49} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={47} rx={3} ry={2.2} />
      <g transform="rotate(105 44 48)">
        <PetScarf mood={mood} x={29} y={43} width={35} knotCx={52} knotCy={43} />
      </g>
    </PetSvg>
  );
}
