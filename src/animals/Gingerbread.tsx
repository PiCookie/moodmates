/**
 * Lebkuchenmännchen im Retro-Stil
 *
 * Erkennungsmerkmale: braune Keksform, Zuckerguss, zwei Knöpfe.
 */

import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const DOUGH: Record<Shade, string> = { own: '#c4834a', blue: '#9aa8d8', yellow: '#dca53d' };

export function Gingerbread({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      <path d="M33,9 C44,9 50,17 50,27 C50,34 47,39 43,42 C47,45 53,46 58,47 C64,48 63,58 56,58 C52,58 48,57 45,56 C45,62 48,67 51,73 C54,81 44,85 40,78 C38,74 36,70 33,70 C30,70 28,74 26,78 C22,85 12,81 15,73 C18,67 21,62 21,56 C18,57 14,58 10,58 C3,58 2,48 8,47 C13,46 19,45 23,42 C19,39 16,34 16,27 C16,17 22,9 33,9 Z" fill={DOUGH[tint]} {...line} />
      <path d="M7.5,49 q2,3 0,7 M58.5,49 q-2,3 0,7 M17,75 q4,0 7,3.5 M49,75 q-4,0 -7,3.5" stroke="#fff7ed" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22,17 q3,3 5.5,0 q2.7,3 5.5,0 q2.7,3 5.5,0 q2.5,3 5.5,0" stroke="#fff7ed" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="33" cy="50" r="2.8" fill="#d63a3a" {...line} />
      <circle cx="33" cy="59" r="2.8" fill="#2f8f5b" {...line} />
      {mood === 'neutral' && [22, 44].map((cx) => <ellipse key={cx} cx={cx} cy="32" rx="3" ry="2" fill="#f472b6" opacity="0.35" />)}

      <PetScarf x={18} y={39.5} width={30} knotCx={42} knotCy={44.5} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={27} eyeDx={7} mouthY={34} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={32} rx={3} ry={2.2} />
    </PetSvg>
  );
}
