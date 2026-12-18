/**
 * Beluga im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: weißer Wal mit rundem Stirnhöcker, ohne Rückenflosse.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#cfe3fd',
  cold:    '#e3eaf3',
  neutral: '#f4f6fa',
  warm:    '#fcf6ec',
};

const SHADE: Record<Look, string> = {
  frozen:  '#b3d0fb',
  cold:    '#cdd8e6',
  neutral: '#dde5ef',
  warm:    '#f0e6d6',
};

export function BelugaV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const shade = SHADE[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={66} />

      {/* ── Wasserfontäne ── */}
      {mood === 'warm' && (
        <>
          <path d="M24,23 C23,17 19,14 15,17 M24,23 L24,9 M24,23 C25,17 29,14 33,17" {...line} strokeWidth="4.6" />
          <path d="M24,23 C23,17 19,14 15,17 M24,23 L24,9 M24,23 C25,17 29,14 33,17" stroke="#8fd3f4" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {/* ── Runder Stirnhöcker, Körper und Schwanzflosse in einem Umriss ── */}
      <path d="M6,49 C6,44 8,41 10,40 C9,28 17,21 27,21 C37,21 42,29 44,34 C48,36 50,39 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,68 35,69 28,69 C17,69 8,62 7,55 C6,53 6,51 6,49 Z" fill={fur} {...line} />
      <path d="M10,58 C19,63 39,63 52,54 C49,63 40,68 28,68 C19,68 13,64 10,58 Z" fill={shade} />
      <path d="M15,30 C17,26 21,24 26,23.5" stroke="white" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />

      {/* ── Brustflosse ── */}
      <path d="M32,57 C32,66 38,72 46,72 C45,67 43,62 42,57" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun mood={mood} cx={62} cy={9} />
      <PetSweat isHot={isHot} x={1} y={30} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={39} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <g transform="rotate(105 44 48)">
        <PetScarf mood={mood} x={29} y={43} width={35} knotCx={52} knotCy={43} />
      </g>
    </PetSvg>
  );
}
