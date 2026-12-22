/**
 * Kuh im Retro-Stil
 *
 * Erkennungsmerkmale: weißes Fell mit braunen Flecken, kleine Hörner, seitlich abstehende Ohren,
 * großes rosa Maul, gespaltene Hufe, Schwanz mit Quaste.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Look, string> = {
  frozen:  '#f2f7fe',
  cold:    '#f1f1f1',
  neutral: '#fdfbf6',
  warm:    '#fffaee',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#ffffff',
  cold:    '#ffffff',
  neutral: '#ffffff',
  warm:    '#ffffff',
};

const PATCH: Record<Look, string> = {
  frozen:  '#9db6e0',
  cold:    '#8a7f7a',
  neutral: '#6b4a38',
  warm:    '#74503a',
};

const MUZZLE: Record<Look, string> = {
  frozen:  '#c3d7f3',
  cold:    '#e4c3c9',
  neutral: '#f8b7c1',
  warm:    '#fbb2ab',
};

const HOOF: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#7c716c',
  neutral: '#4a3a30',
  warm:    '#52392b',
};

const HORN: Record<Look, string> = {
  frozen:  '#eaf2ff',
  cold:    '#e9e3d8',
  neutral: '#f4e6c4',
  warm:    '#f7e4b8',
};

export function Cow({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const patch = PATCH[mood];
  const muzzle = MUZZLE[mood];
  const hoof = HOOF[mood];
  const horn = HORN[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanz mit Quaste ── */}
      <path d="M51,57 C57,60 58,66 56,70" {...line} strokeWidth="1.6" />
      <ellipse cx="56" cy="72" rx="2.2" ry="3.4" fill={patch} {...line} strokeWidth="1.2" />

      {/* ── Hörner und seitliche Ohren (hinter dem Kopf) ── */}
      <path d="M22,17 C17,14 16,9 19.5,8.5 C21,10.5 23,12.5 25,14 Z" fill={horn} {...line} />
      <path d="M44,17 C49,14 50,9 46.5,8.5 C45,10.5 43,12.5 41,14 Z" fill={horn} {...line} />
      <ellipse cx="12.5" cy="24" rx="7" ry="3.7" fill={fur} {...line} transform="rotate(-18 12.5 24)" />
      <ellipse cx="53.5" cy="24" rx="7" ry="3.7" fill={fur} {...line} transform="rotate(18 53.5 24)" />
      <ellipse cx="13.5" cy="24" rx="3.6" ry="1.7" fill={muzzle} transform="rotate(-18 13.5 24)" />
      <ellipse cx="52.5" cy="24" rx="3.6" ry="1.7" fill={muzzle} transform="rotate(18 52.5 24)" />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M33,43 C47,43 53,55 52,66 C51,74 44,75 33,75 C22,75 15,74 14,66 C13,55 19,43 33,43 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63.5" rx="9.5" ry="9.5" fill={light} />
      {/* ── Flecken auf dem Körper ── */}
      <ellipse cx="22.6" cy="50.2" rx="3.4" ry="2.4" fill={patch} transform="rotate(-15 22.6 50.2)" />
      <ellipse cx="41.2" cy="48.8" rx="2.7" ry="2" fill={patch} transform="rotate(14 41.2 48.8)" />
      <ellipse cx="33" cy="54.2" rx="2.2" ry="1.8" fill={patch} />
      <ellipse cx="47.3" cy="57" rx="2.3" ry="3.3" fill={patch} />
      <ellipse cx="18" cy="57.4" rx="1.9" ry="3.1" fill={patch} />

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

      {/* ── Runder Kopf mit Fleck ── */}
      <ellipse cx="33" cy="28.5" rx="16" ry="15" fill={fur} {...line} />
      <ellipse cx="30.4" cy="19.4" rx="3.5" ry="2.3" fill={patch} transform="rotate(-18 30.4 19.4)" />

      {/* ── Großes Maul ── */}
      <ellipse cx="33" cy="36" rx="10.3" ry="7.2" fill={muzzle} {...line} strokeWidth="1.3" />
      <ellipse cx="29.3" cy="34.6" rx="1.2" ry="1.7" fill={OUTLINE} opacity="0.75" />
      <ellipse cx="36.7" cy="34.6" rx="1.2" ry="1.7" fill={OUTLINE} opacity="0.75" />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={2} y={30} />

      <Face mood={mood} blinking={blinking} eyeY={24.5} eyeDx={10.5} mouthY={39.6} />
      <PetBlush mood={mood} leftCx={17.5} rightCx={48.5} cy={34} rx={3.2} ry={2.3} />
      <PetScarf mood={mood} x={19} y={44} width={28} knotCx={44} knotCy={50} small />
    </PetSvg>
  );
}
