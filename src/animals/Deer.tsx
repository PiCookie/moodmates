/**
 * Reh im Retro-Stil
 *
 * Erkennungsmerkmale: große Ohren, kleines Geweih, weiße Tupfen, dunkle Nase, helle Schnauze, Hufe.
 */

import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Shade, string> = {
  blue:   '#b4c6ea',
  own:    '#cf9150',
  yellow: '#dc9446',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#fbecd2',
  yellow: '#ffe9c6',
};

const ANTLER: Record<Shade, string> = {
  blue:   '#7a90c0',
  own:    '#8a5a32',
  yellow: '#945d2f',
};

export function Deer({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const antler = ANTLER[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Stummelschwanz ── */}
      <path d="M46,64 C50,56 57,54 60,57 C58,63 54,67 48,68 Z" fill={light} {...line} />

      {/* ── Geweih ── */}
      {['M26,20 L23,4 M24.6,13 L17,7', 'M40,20 L43,4 M41.4,13 L49,7'].map((d) => (
        <g key={d}>
          <path d={d} {...line} strokeWidth="4.8" />
          <path d={d} stroke={antler} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}

      {/* ── Große Ohren ── */}
      <path d="M21,26 C14,17 6,17 2,20 C5,29 13,33 21,32 Z M45,26 C52,17 60,17 64,20 C61,29 53,33 45,32 Z" fill={fur} {...line} />
      <path d="M18,26 C13,21 9,21 6,22 C9,27 13,29 18,29 Z M48,26 C53,21 57,21 60,22 C57,27 53,29 48,29 Z" fill={light} />

      {/* ── Körper mit Tupfen ── */}
      <path d="M28,46 C20,48 16,56 16,64 C16,70 17,72 19,74 L47,74 C49,72 50,70 50,64 C50,56 46,48 38,46 Z" fill={fur} {...line} />
      {[[21, 58, 1.8], [45, 57, 1.8], [19.5, 65, 1.4], [47, 64, 1.4], [43, 51, 1.3], [23, 51, 1.3]].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={light} />
      ))}

      {/* ── Hinterhufe ── */}
      {[{ cx: 16.5, dir: -1 }, { cx: 49.5, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="7" ry="5.2" fill={fur} {...line} />
          <ellipse cx={cx + dir * 2.4} cy="73" rx="3.6" ry="3.4" fill={antler} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Vorderbeine mit Hufen ── */}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},59 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},59`} fill={fur} {...line} />
          <path d={`M${x},71.5 L${x + 8.5},71.5 L${x + 8.5},73.5 C${x + 8},77.5 ${x + 0.5},77.5 ${x},73.5 Z`} fill={antler} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={20} y={45.5} width={26} knotCx={43} knotCy={51.5} small />

      {/* ── Kopf mit heller Schnauze ── */}
      <path d="M33,16 C43,16 49,23 49,32 C49,42 41,49 33,49 C25,49 17,42 17,32 C17,23 23,16 33,16 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="40" rx="9.5" ry="7.5" fill={light} />
      <ellipse cx="33" cy="35.5" rx="2.8" ry="2" fill={OUTLINE} />

      <PetSnowflakes left={{ x: 3, y: 40 }} right={{ x: 62, y: 42 }} />
      <PetSun cx={59} cy={43} />

      <Face mood={mood} blinking={blinking} eyeY={28.5} eyeDx={8} mouthY={40} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
