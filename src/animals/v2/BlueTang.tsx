/**
 * Doktorfisch im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: blauer Körper, dunkle Palettenzeichnung, gelbe Schwanzflosse.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#8fa9d0',
  neutral: '#3f86e8',
  warm:    '#3577dc',
};

const DARK: Record<Look, string> = {
  frozen:  '#7f9bd8',
  cold:    '#4a5878',
  neutral: '#1d3261',
  warm:    '#1b2c55',
};

const TAIL: Record<Look, string> = {
  frozen:  '#e0ecff',
  cold:    '#e6dc9a',
  neutral: '#fbd12f',
  warm:    '#f8c51b',
};

export function BlueTangV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const dark = DARK[mood];
  const tail = TAIL[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={66} />

      {/* ── Gelbe Schwanzflosse, blaue Rücken- und Bauchflosse ── */}
      <path d="M50,41 C54,36 59,31 64,30 C61,38 61,54 64,62 C59,61 54,56 50,51 Z" fill={tail} {...line} />
      <path d="M16,29 C22,16 40,15 50,31 Z M20,62 C26,74 42,77 50,61 Z" fill={dark} {...line} />

      {/* ── Körper mit Palettenzeichnung ── */}
      <path d="M7,46 C7,32 17,24 30,24 C44,24 54,34 54,46 C54,58 44,68 30,68 C17,68 7,60 7,46 Z" fill={fur} />
      <path d="M30,28 C43,27 52,35 52,46 C52,55 45,60 38,57 C45,53 45,45 41,41 C38,37 33,36 30,28 Z" fill={dark} />
      <path d="M7,46 C7,32 17,24 30,24 C44,24 54,34 54,46 C54,58 44,68 30,68 C17,68 7,60 7,46 Z" {...line} />

      {/* ── Seitenflosse mit gelbem Rand ── */}
      <path d="M36,49 C43,48 46,52 45,58 C39,60 35,56 36,49 Z" fill={tail} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun mood={mood} cx={63} cy={12} />
      <PetSweat isHot={isHot} x={3} y={16} />
      {mood !== 'warm' && !(mood === 'neutral' && blinking) && [15.5, 30.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="40" rx="5.2" ry="5.6" fill="white" {...line} />
      ))}
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={40} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={49} rx={3} ry={2.2} />
      <g transform="rotate(105 44 48)">
        <PetScarf mood={mood} x={26} y={43} width={38} knotCx={52} knotCy={43} />
      </g>
    </PetSvg>
  );
}
