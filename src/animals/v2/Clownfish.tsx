/**
 * Clownfisch im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: oranger Körper mit weißen, dunkel umrandeten Streifen, runde Flossen.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#e8a87a',
  neutral: '#fb8a2c',
  warm:    '#f97a18',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#f1f3f6',
  neutral: '#fffaf0',
  warm:    '#fff6e4',
};

export function ClownfishV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={66} />

      {/* ── Rücken-, Bauch- und Schwanzflosse ── */}
      <path d="M50,41 C54,35 59,32 63,33 C66,40 66,52 63,59 C59,60 54,57 50,51 Z M19,28 C23,16 35,13 45,20 C43,23 44,27 47,30 Z M23,64 C25,73 35,77 43,72 C40,69 40,66 42,63 Z" fill={fur} {...line} />

      {/* ── Körper mit weißen, dunkel umrandeten Streifen ── */}
      <path d="M7,46 C7,32 17,24 30,24 C44,24 54,34 54,46 C54,58 44,68 30,68 C17,68 7,60 7,46 Z" fill={fur} />
      <path d="M37,25.2 C42,34 42,58 37,67 C39.5,66.5 41.5,65.8 43.5,65 C49,56 49,36 43.5,27 C41.5,26 39.5,25.6 37,25.2 Z M50,34 C51.5,40 51.5,52 50,58 C52.5,55 54,50.5 54,46 C54,41.5 52.5,37 50,34 Z" fill={light} {...line} />
      <path d="M7,46 C7,32 17,24 30,24 C44,24 54,34 54,46 C54,58 44,68 30,68 C17,68 7,60 7,46 Z" {...line} />

      {/* ── Seitenflosse ── */}
      <path d="M36,49 C43,48 46,52 45,58 C39,60 35,56 36,49 Z" fill={fur} {...line} />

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
