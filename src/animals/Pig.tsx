/**
 * Schwein im Retro-Stil
 *
 * Erkennungsmerkmale: rosa, große runde Schnauze mit zwei Nasenlöchern, Schlappohren,
 * Ringelschwänzchen, gespaltene Hufe.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Look, string> = {
  frozen:  '#d3e1f7',
  cold:    '#e3c6cc',
  neutral: '#f9b9c6',
  warm:    '#fbb3a8',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eef4fe',
  cold:    '#f0dde1',
  neutral: '#fdd5dd',
  warm:    '#fdd0c6',
};

const SNOUT: Record<Look, string> = {
  frozen:  '#b6cdf0',
  cold:    '#d2a9b2',
  neutral: '#f08fa5',
  warm:    '#f48f86',
};

const HOOF: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#a78890',
  neutral: '#c46a80',
  warm:    '#c5645a',
};

export function Pig({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const snout = SNOUT[mood];
  const hoof = HOOF[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Ringelschwänzchen ── */}
      <path d="M50,60 C57,55 62,61.5 58,65 C55.8,66.8 53.6,64.4 55.6,63" {...line} strokeWidth="4.2" />
      <path d="M50,60 C57,55 62,61.5 58,65 C55.8,66.8 53.6,64.4 55.6,63" stroke={fur} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* ── Schlappohren (hinter dem Kopf) ── */}
      <path d="M19,25 C12,23 11,14 15,11.5 C21,12 25,17 26,22 Z" fill={fur} {...line} />
      <path d="M47,25 C54,23 55,14 51,11.5 C45,12 41,17 40,22 Z" fill={fur} {...line} />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M33,43 C47,43 53,55 52,66 C51,74 44,75 33,75 C22,75 15,74 14,66 C13,55 19,43 33,43 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63.5" rx="9.5" ry="9.5" fill={light} />

      {/* ── Hinterbeine mit gespaltenen Hufen ── */}
      {[16, 50].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="7.5" ry="6.6" fill={fur} {...line} />
          <ellipse cx={cx} cy="72" rx="4.7" ry="3.2" fill={hoof} />
          <path d={`M${cx},69.6 L${cx},74.4`} {...line} strokeWidth="0.9" />
        </g>
      ))}

      {/* ── Arme auf dem Bauch mit Hufen ── */}
      <ellipse cx="24.5" cy="61" rx="4.4" ry="7.8" fill={fur} {...line} transform="rotate(-28 24.5 61)" />
      <ellipse cx="41.5" cy="61" rx="4.4" ry="7.8" fill={fur} {...line} transform="rotate(28 41.5 61)" />
      {[{ cx: 24.5, angle: -28 }, { cx: 41.5, angle: 28 }].map(({ cx, angle }) => (
        <g key={cx} transform={`rotate(${angle} ${cx} 61)`}>
          <path d={`M${cx - 3.1},66 C${cx - 3.1},64.6 ${cx + 3.1},64.6 ${cx + 3.1},66 C${cx + 3.1},68.6 ${cx + 1.5},69 ${cx},69 C${cx - 1.5},69 ${cx - 3.1},68.6 ${cx - 3.1},66 Z`} fill={hoof} />
          <path d={`M${cx},65.8 L${cx},68.8`} {...line} strokeWidth="0.9" />
        </g>
      ))}

      {/* ── Runder Kopf ── */}
      <ellipse cx="33" cy="28.5" rx="17" ry="15.5" fill={fur} {...line} />

      {/* ── Rüsselschnauze ── */}
      <ellipse cx="33" cy="32.8" rx="8.2" ry="5.8" fill={snout} {...line} strokeWidth="1.3" />
      <ellipse cx="30" cy="32.8" rx="1.15" ry="1.9" fill={OUTLINE} opacity="0.8" />
      <ellipse cx="36" cy="32.8" rx="1.15" ry="1.9" fill={OUTLINE} opacity="0.8" />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={2} y={30} />

      <Face mood={mood} blinking={blinking} eyeY={24} eyeDx={10.5} mouthY={39.8} />
      <PetBlush mood={mood} leftCx={17.5} rightCx={48.5} cy={33.8} rx={3.4} ry={2.4} />
      <PetScarf mood={mood} x={19} y={44} width={28} knotCx={44} knotCy={50} small />
    </PetSvg>
  );
}
