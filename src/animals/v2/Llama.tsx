/**
 * Lama im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: langer Hals, lange Ohren, Wollschopf, flauschiger Körper, bunte Halsquasten.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { PINK } from '../../shared';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#e6ecf3',
  neutral: '#f1e2c8',
  warm:    '#f6dfae',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#f7f9fb',
  neutral: '#fff8ea',
  warm:    '#fff3d6',
};

const HOOF: Record<Look, string> = {
  frozen:  '#6f8fd6',
  cold:    '#8b8f99',
  neutral: '#8a6a4c',
  warm:    '#8c6540',
};

export function LlamaV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const hoof = HOOF[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Flauschiger Körper ── */}
      <path d="M22,50 C17,48 13,52 15,56 C10,58 10,64 14,66 C12,71 17,75 22,73 C24,76 30,76 33,74 C36,76 42,76 44,73 C49,75 54,71 52,66 C56,64 56,58 51,56 C53,52 49,48 44,50 Z" fill={fur} {...line} />

      {/* ── Beine mit dunklen Hufen ── */}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},62 L${x},72 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},72 L${x + 8.5},62`} fill={fur} {...line} />
          <path d={`M${x},72.5 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},72.5 Z`} fill={hoof} {...line} />
        </g>
      ))}

      {/* ── Lange Ohren ── */}
      <path d="M22,21 C17,15 16,7 19,3 C23,5 27,11 28,17 Z M44,21 C49,15 50,7 47,3 C43,5 39,11 38,17 Z" fill={fur} {...line} />
      <path d="M22.5,17 C20,13 19.5,9 20,7 C22,9 24.5,13 25,16 Z M43.5,17 C46,13 46.5,9 46,7 C44,9 41.5,13 41,16 Z" fill={PINK} />

      {/* ── Kopf und langer Hals in einem Umriss ── */}
      <path d="M21,59 C24,54 25,47 24,41 C23,37 19,33 19,27 C19,20 23,13 33,13 C43,13 47,20 47,27 C47,33 43,37 42,41 C41,47 42,54 45,59" fill={fur} {...line} />

      {/* ── Wollschopf ── */}
      <path d="M25,17 C22,13 26,9 29,11 C30,7 36,7 37,11 C40,9 44,13 41,17 C37,15 29,15 25,17 Z" fill={light} {...line} />

      {/* ── Bunte Halsquasten ── */}
      <path d="M24,52 C29,55 37,55 42,52" stroke="#d9543f" strokeWidth="2.6" strokeLinecap="round" />
      {[[27, '#f2b63a'], [33, '#3f9484'], [39, '#f2b63a']].map(([x, color]) => (
        <circle key={x} cx={x} cy={x === 33 ? 57 : 56} r="2" fill={color as string} {...line} strokeWidth="1" />
      ))}

      {/* ── Schnauze ── */}
      <ellipse cx="33" cy="32.5" rx="8" ry="6" fill={light} />
      <path d="M30.5,29.5 L32,30.8 M35.5,29.5 L34,30.8" {...line} strokeWidth="1.3" />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 24 }} right={{ x: 61, y: 26 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={16} />

      <Face mood={mood} blinking={blinking} eyeY={24} eyeDx={8} mouthY={33} />
      <PetBlush mood={mood} leftCx={22.5} rightCx={43.5} cy={31} rx={3} ry={2.2} />
      <PetScarf mood={mood} x={20} y={41} width={26} knotCx={43} knotCy={48} />
    </PetSvg>
  );
}
