/**
 * Ziege im Retro-Stil
 *
 * Erkennungsmerkmale: geschwungene Hörner, seitlich abstehende Ohren, Kinnbart, Stummelschwanz, Hufe.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Look, string> = {
  frozen:  '#dbe8fb',
  cold:    '#e6e0d8',
  neutral: '#f4ecdf',
  warm:    '#f8e9d0',
};

const PATCH: Record<Look, string> = {
  frozen:  '#a9bbe0',
  cold:    '#b39c8c',
  neutral: '#c99a70',
  warm:    '#d29a68',
};

const HORN: Record<Look, string> = {
  frozen:  '#8fa6cf',
  cold:    '#8d7b6c',
  neutral: '#a58660',
  warm:    '#ae8a5c',
};

export function Goat({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const patch = PATCH[mood];
  const horn = HORN[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Stummelschwanz ── */}
      <path d="M46,62 C50,54 56,52 59,54 C58,60 54,65 48,66 Z" fill={fur} {...line} />

      {/* ── Geschwungene Hörner ── */}
      <path d="M26,21 C24,10 17,5 8,8 C13,11 17,14 20,24 Z M40,21 C42,10 49,5 58,8 C53,11 49,14 46,24 Z" fill={horn} {...line} />
      <path d="M17,9 L14.5,12 M21,12.5 L18,15.5 M49,9 L51.5,12 M45,12.5 L48,15.5" {...line} strokeWidth="0.9" opacity="0.6" />

      {/* ── Ohren seitlich ── */}
      <path d="M20,27 C12,24 5,28 3,35 C10,37 17,35 22,32 Z M46,27 C54,24 61,28 63,35 C56,37 49,35 44,32 Z" fill={fur} {...line} />
      <path d="M19,29 C13,28 9,30 7,33 C12,34 16,33 20,31 Z M47,29 C53,28 57,30 59,33 C54,34 50,33 46,31 Z" fill={patch} />

      {/* ── Körper ── */}
      <path d="M28,46 C20,47 15.5,55 15,64 C14.8,69 16,72 19,74 L47,74 C50,72 51.2,69 51,64 C50.5,55 46,47 38,46 Z" fill={fur} {...line} />
      <ellipse cx="43" cy="62" rx="4.5" ry="5.5" fill={patch} />

      {/* ── Hinterhufe ── */}
      {[{ cx: 16.5, dir: -1 }, { cx: 49.5, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="7" ry="5.2" fill={fur} {...line} />
          <ellipse cx={cx + dir * 2.4} cy="73" rx="3.6" ry="3.4" fill={horn} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Vorderbeine mit Hufen ── */}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},60 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},60`} fill={fur} {...line} />
          <path d={`M${x},71.5 L${x + 8.5},71.5 L${x + 8.5},73.5 C${x + 8},77.5 ${x + 0.5},77.5 ${x},73.5 Z`} fill={horn} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Kinnbart ── */}
      <path d="M28,49 C29,55 31,59 33,63 C35,59 37,55 38,49 Z" fill={patch} {...line} />

      {/* ── Kopf ── */}
      <path d="M33,17 C42,17 48,23 47,32 C46,42 40,52 33,52 C26,52 20,42 19,32 C18,23 24,17 33,17 Z" fill={fur} {...line} />
      <path d="M26,19 C22,23 21,30 24,34 C28,34 31,30 30,24 C29,21 28,19 26,19 Z" fill={patch} />
      <ellipse cx="33" cy="43" rx="8.5" ry="6.5" fill={fur} />
      {[30, 36].map((cx) => (
        <ellipse key={cx} cx={cx} cy="37.6" rx="1" ry="1.3" fill={OUTLINE} opacity="0.75" />
      ))}

      <PetSnowflakes mood={mood} left={{ x: 3, y: 18 }} right={{ x: 62, y: 20 }} />
      <PetSun mood={mood} cx={59} cy={47} />
      <PetSweat isHot={isHot} x={4} y={48} />

      <Face mood={mood} blinking={blinking} eyeY={30} eyeDx={7} mouthY={41} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={37} rx={2.6} ry={2} />
      <PetScarf mood={mood} x={20} y={46.5} width={26} knotCx={43} knotCy={52.5} small />
    </PetSvg>
  );
}
