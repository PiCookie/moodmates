/**
 * Delfin im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: Schnabel, sichelförmige Rückenflosse, heller Bauch.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#a4b6c9',
  neutral: '#6ea8dc',
  warm:    '#62a0d8',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#e6edf4',
  neutral: '#e3f3fb',
  warm:    '#e8f6fc',
};

export function DolphinV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={66} />

      {/* ── Sichelförmige Rückenflosse ── */}
      <path d="M29,28 C32,18 39,13 47,13 C43,18 42,26 45,33 Z" fill={fur} {...line} />

      {/* ── Körper mit Schnabel und Schwanzflosse in einem Umriss ── */}
      <path d="M2,52 C4,49 8,48 11,46 C12,33 20,26 30,26 C41,26 47,34 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,67.5 35,68 28,68 C19,68 13,63 10,57 C6,57 3,55 2,52 Z" fill={fur} {...line} />
      <path d="M11,56.5 C20,53 37,59 52,52 C48,63 39,67 28,67 C19,67 14,63 11,56.5 Z" fill={light} />

      {/* ── Brustflosse ── */}
      <path d="M31,57 C31,66 37,72 45,73 C43,68 42,62 41,57" fill={fur} {...line} />

      {/* ── Schnabellinie als Mund ── */}
      {(mood === 'neutral' || mood === 'warm') && <path d="M3.5,52.5 C9,54 16,54.5 21,50.5" {...line} />}
      {mood === 'cold' && <path d="M3.5,53.5 C9,52 15,51.5 20,55" {...line} />}
      {mood === 'frozen' && <path d="M3.5,53 Q7,51 10,53 Q13,55 16,53 Q18,51.5 21,53.5" {...line} />}

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun mood={mood} cx={62} cy={9} />
      <PetSweat isHot={isHot} x={1} y={30} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={40} eyeDx={7.5} mouthY={51} mouth={false} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <g transform="rotate(105 44 48)">
        <PetScarf mood={mood} x={29} y={43} width={35} knotCx={52} knotCy={43} />
      </g>
    </PetSvg>
  );
}
