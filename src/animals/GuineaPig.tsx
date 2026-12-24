/**
 * Meerschweinchen im Retro-Stil
 *
 * Erkennungsmerkmale: runder Körper ohne Schwanz, hängende Ohren, dreifarbiges Fell, Wirbel auf dem Kopf.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const WHITE: Record<Look, string> = {
  frozen:  '#eef5ff',
  cold:    '#f0ecea',
  neutral: '#fdf8f0',
  warm:    '#fff3e0',
};

const ORANGE: Record<Look, string> = {
  frozen:  '#a3b6e0',
  cold:    '#c39272',
  neutral: '#d9883f',
  warm:    '#e4853a',
};

const BROWN: Record<Look, string> = {
  frozen:  '#7388bb',
  cold:    '#75605a',
  neutral: '#6e4630',
  warm:    '#7a4a2e',
};

export function GuineaPig({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const white = WHITE[mood];
  const orange = ORANGE[mood];
  const brown = BROWN[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Runder, breiter Körper ── */}
      <path d="M33,42 C50,42 57,54 56,64 C55,73 46,75 33,75 C20,75 11,73 10,64 C9,54 16,42 33,42 Z" fill={white} {...line} />
      <path d="M45,45.5 C52,49 56,56 56,64 C56,68 53,71 50,72 C43,66 41,54 45,45.5 Z" fill={brown} />
      <path d="M21,45.5 C14,49 10,56 10,63 C14,64 20,60 22,54 Z" fill={orange} />

      {/* ── Pfötchen ── */}
      {[19, 47].map((cx) => (
        <ellipse key={cx} cx={cx} cy="75" rx="6.5" ry="3.6" fill="#f2b8a8" {...line} />
      ))}
      {[{ x: 22.5, a: -40, hand: 29.5 }, { x: 43.5, a: 40, hand: 36.5 }].map(({ x, a, hand }) => (
        <g key={x}>
          <ellipse cx={x} cy="58.5" rx="3.8" ry="8" fill={white} {...line} transform={`rotate(${a} ${x} 58.5)`} />
          <circle cx={hand} cy="65" r="3.2" fill="#f2b8a8" {...line} />
        </g>
      ))}

      {/* ── Kopf mit Blesse ── */}
      <path d="M33,17 C45,17 52,25 52,35 C52,45 44,50 33,50 C22,50 14,45 14,35 C14,25 21,17 33,17 Z" fill={white} {...line} />
      <path d="M28,17.8 C19,20 14,27 14,35 C14,40 17,44 21,46 C28,40 31,28 28,17.8 Z" fill={orange} />
      <path d="M38,17.8 C47,20 52,27 52,35 C52,40 49,44 45,46 C38,40 35,28 38,17.8 Z" fill={brown} />
      <path d="M33,17 C45,17 52,25 52,35 C52,45 44,50 33,50 C22,50 14,45 14,35 C14,25 21,17 33,17 Z" {...line} />
      <path d="M30,18 C30,13 33,11 37,11 C35,13 35,14 39,14 C38,16 36,17.5 35,18 Z" fill={white} {...line} />

      {/* ── Hängende Ohren ── */}
      <path d="M19,23 C11,19 6,22 6,29 C11,31 16,31 20,29 Z" fill={orange} {...line} />
      <path d="M47,23 C55,19 60,22 60,29 C55,31 50,31 46,29 Z" fill={brown} {...line} />

      {/* ── Nase ── */}
      <path d="M30,35.5 Q33,34.3 36,35.5 Q34.8,38 33,38 Q31.2,38 30,35.5 Z" fill="#e8908c" stroke={OUTLINE} strokeWidth="1.1" />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 13 }} right={{ x: 62, y: 15 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={40} />

      <Face mood={mood} blinking={blinking} eyeY={29.5} eyeDx={8.5} mouthY={40.5} />
      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={37.5} rx={2.8} ry={2.1} />
      <PetScarf mood={mood} x={19} y={46} width={28} knotCx={44} knotCy={52} small />
    </PetSvg>
  );
}
