/**
 * Blauwal im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: mächtiger Körper, Kehlfurchen am Bauch, Wasserfontäne.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#8aa3c4',
  neutral: '#4f86c6',
  warm:    '#477cbd',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#dbe4ef',
  neutral: '#cfe6f6',
  warm:    '#d8ecf7',
};

export function BlueWhaleV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={66} />

      {/* ── Wasserfontäne ── */}
      {mood === 'warm' && (
        <>
          <path d="M28,23 C27,17 23,14 19,17 M28,23 L28,10 M28,23 C29,17 33,14 37,17" {...line} strokeWidth="4.6" />
          <path d="M28,23 C27,17 23,14 19,17 M28,23 L28,10 M28,23 C29,17 33,14 37,17" stroke="#8fd3f4" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {/* ── Mächtiger Körper mit Schwanzflosse in einem Umriss ── */}
      <path d="M6,46 C6,31 16,23 29,23 C40,23 47,33 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,68 35,69 28,69 C15,69 6,60 6,46 Z" fill={fur} {...line} />
      <path d="M7,52 C18,58 40,59 54,49 C52,62 41,68 28,68 C18,68 10,62 7,52 Z" fill={light} />
      <path d="M12,59 C22,63 38,63 48,58 M18,64 C25,66 35,66 41,64" {...line} strokeWidth="0.9" opacity="0.45" />

      {/* ── Brustflosse ── */}
      <path d="M33,57 C34,65 40,71 48,71 C46,66 44,61 43,56" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun mood={mood} cx={62} cy={9} />
      <PetSweat isHot={isHot} x={1} y={30} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={40} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <g transform="rotate(105 44 48)">
        <PetScarf mood={mood} x={29} y={43} width={35} knotCx={52} knotCy={43} />
      </g>
    </PetSvg>
  );
}
