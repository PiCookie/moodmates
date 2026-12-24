/**
 * Rentier im Retro-Stil
 *
 * Erkennungsmerkmale: großes verzweigtes Geweih, helle Halskrause, breite helle Schnauze, Hufe.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Look, string> = {
  frozen:  '#a3b6e0',
  cold:    '#8c7a70',
  neutral: '#8f6a52',
  warm:    '#9c6f50',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eef5ff',
  cold:    '#e6e0da',
  neutral: '#f3ebe0',
  warm:    '#faecd8',
};

const ANTLER: Record<Look, string> = {
  frozen:  '#c3d5f4',
  cold:    '#c9b299',
  neutral: '#dcb583',
  warm:    '#e5ba7e',
};

const LEFT_ANTLER = 'M27,20 C20,18 12,14 10,3 M12.5,10 L4,8 M17,15 L8,18 M20,17 L21,7';

export function Reindeer({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Großes verzweigtes Geweih (links, rechts gespiegelt) ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          <path d={LEFT_ANTLER} {...line} strokeWidth="5.6" />
          <path d={LEFT_ANTLER} stroke={ANTLER[mood]} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}

      {/* ── Ohren ── */}
      <path d="M20,26 C14,21 8,22 5,25 C9,31 15,33 21,31 Z M46,26 C52,21 58,22 61,25 C57,31 51,33 45,31 Z" fill={fur} {...line} />

      {/* ── Körper ── */}
      <path d="M28,46 C20,48 16,56 16,64 C16,70 17,72 19,74 L47,74 C49,72 50,70 50,64 C50,56 46,48 38,46 Z" fill={fur} {...line} />

      {/* ── Hinterhufe ── */}
      {[{ cx: 16.5, dir: -1 }, { cx: 49.5, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="7" ry="5.2" fill={fur} {...line} />
          <ellipse cx={cx + dir * 2.4} cy="73" rx="3.6" ry="3.4" fill={OUTLINE} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Vorderbeine mit Hufen ── */}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},60 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},60`} fill={fur} {...line} />
          <path d={`M${x},71.5 L${x + 8.5},71.5 L${x + 8.5},73.5 C${x + 8},77.5 ${x + 0.5},77.5 ${x},73.5 Z`} fill={OUTLINE} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Zottige Halskrause ── */}
      <path d="M22,47 L20,56 L25,54 L26,62 L31,58 L33,65 L35,58 L40,62 L41,54 L46,56 L44,47 Z" fill={light} {...line} />

      {/* ── Kopf mit breiter Schnauze ── */}
      <path d="M33,17 C43,17 48,24 48,32 C48,38 45,40 44,44 C43,49 38,51 33,51 C28,51 23,49 22,44 C21,40 18,38 18,32 C18,24 23,17 33,17 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="42" rx="10.5" ry="8" fill={light} />
      <ellipse cx="33" cy="37.5" rx="3.6" ry="2.5" fill={OUTLINE} />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 40 }} right={{ x: 62, y: 42 }} />
      <PetSun mood={mood} cx={59} cy={43} />
      <PetSweat isHot={isHot} x={5} y={44} />

      <Face mood={mood} blinking={blinking} eyeY={29} eyeDx={8} mouthY={42} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={36} rx={2.6} ry={2} />
      <PetScarf mood={mood} x={20} y={47} width={26} knotCx={43} knotCy={53} small />
    </PetSvg>
  );
}
