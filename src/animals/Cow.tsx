/**
 * Kuh im Retro-Stil
 *
 * Erkennungsmerkmale: weißes Fell mit braunen Flecken, kleine Hörner, seitlich abstehende Ohren,
 * großes rosa Maul, gespaltene Hufe, Schwanz mit Quaste.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../shared';
import { WearContext } from '../wear';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Shade, string> = {
  blue:   '#f2f7fe',
  own:    '#fdfbf6',
  yellow: '#fffaee',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#ffffff',
  own:    '#ffffff',
  yellow: '#ffffff',
};

const PATCH: Record<Shade, string> = {
  blue:   '#9db6e0',
  own:    '#6b4a38',
  yellow: '#74503a',
};

const MUZZLE: Record<Shade, string> = {
  blue:   '#c3d7f3',
  own:    '#f8b7c1',
  yellow: '#fbb2ab',
};

const HOOF: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#4a3a30',
  yellow: '#52392b',
};

const HORN: Record<Shade, string> = {
  blue:   '#eaf2ff',
  own:    '#f4e6c4',
  yellow: '#f7e4b8',
};

export function Cow({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const patch = PATCH[tint];
  const muzzle = MUZZLE[tint];
  const hoof = HOOF[tint];
  const horn = HORN[tint];
  // Unter der Kochmütze würden von den Hörnern nur Spitzen hervorschauen
  const chefHat = useContext(WearContext).outfit?.head === 'chef-hat';

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanz mit Quaste ── */}
      <path d="M51,57 C57,60 58,66 56,70" {...line} strokeWidth="1.6" />
      <ellipse cx="56" cy="72" rx="2.2" ry="3.4" fill={patch} {...line} strokeWidth="1.2" />

      {/* ── Hörner und seitliche Ohren (hinter dem Kopf) ── */}
      {!chefHat && <>
        <path d="M22,17 C17,14 16,9 19.5,8.5 C21,10.5 23,12.5 25,14 Z" fill={horn} {...line} />
        <path d="M44,17 C49,14 50,9 46.5,8.5 C45,10.5 43,12.5 41,14 Z" fill={horn} {...line} />
      </>}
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

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={19} y={41} width={28} knotCx={44} knotCy={47} small />

      {/* ── Runder Kopf mit Fleck ── */}
      <ellipse cx="33" cy="28.5" rx="16" ry="15" fill={fur} {...line} />
      <ellipse cx="30.4" cy="19.4" rx="3.5" ry="2.3" fill={patch} transform="rotate(-18 30.4 19.4)" />

      {/* ── Großes Maul ── */}
      <ellipse cx="33" cy="36" rx="10.3" ry="7.2" fill={muzzle} {...line} strokeWidth="1.3" />
      <ellipse cx="29.3" cy="34.6" rx="1.2" ry="1.7" fill={OUTLINE} opacity="0.75" />
      <ellipse cx="36.7" cy="34.6" rx="1.2" ry="1.7" fill={OUTLINE} opacity="0.75" />

      <PetSnowflakes left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={24.5} eyeDx={10.5} mouthY={39.6} />
      <PetBlush mood={mood} leftCx={17.5} rightCx={48.5} cy={34} rx={3.2} ry={2.3} />
    </PetSvg>
  );
}
