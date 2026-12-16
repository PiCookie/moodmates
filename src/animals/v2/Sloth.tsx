/**
 * Faultier im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: hängt an einem Ast, lange Arme mit Krallen, schräge Augenstreifen.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE } from '../../shared';
import { Face, IVORY, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#b7b2ad',
  neutral: '#b08c6a',
  warm:    '#b98a5c',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#ebe8e4',
  neutral: '#f3e2c6',
  warm:    '#f8e2bc',
};

const MASK: Record<Look, string> = {
  frozen:  '#6f8fd6',
  cold:    '#6f6862',
  neutral: '#6b4a33',
  warm:    '#6e462a',
};

export function SlothV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const mask = MASK[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Ast mit Blättern ── */}
      <path d="M2,9 C20,6 44,11 64,7" {...line} strokeWidth="7.5" />
      <path d="M2,9 C20,6 44,11 64,7" stroke="#a06c42" strokeWidth="4.8" strokeLinecap="round" />
      <path d="M57,7 C57,2 61,0 65,1 C64,5 61,7 57,7 Z M8,9 C8,14 5,17 1,16 C1,12 4,9 8,9 Z" fill="#9cc96b" {...line} strokeWidth="1.1" />

      {/* ── Lange Arme ── */}
      <path d="M20,9 C13,22 12,42 22,58 M46,9 C53,22 54,42 44,58" {...line} strokeWidth="10" />
      <path d="M20,9 C13,22 12,42 22,58 M46,9 C53,22 54,42 44,58" stroke={fur} strokeWidth="7" strokeLinecap="round" />

      {/* ── Krallen über dem Ast ── */}
      {[20, 46].map((cx) => (
        <path key={cx} d={`M${cx - 4},11 C${cx - 5},5 ${cx - 3},3 ${cx - 1},5 M${cx},11 C${cx - 1},5 ${cx + 1},3 ${cx + 3},5 M${cx + 4},11 C${cx + 3},6 ${cx + 5},4 ${cx + 7},6`}
          {...line} strokeWidth="1.8" />
      ))}

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M22,50 C15,58 16,70 24,74 C29,76 37,76 42,74 C50,70 51,58 44,50 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="64" rx="8.5" ry="8.5" fill={light} />

      {/* ── Baumelnde Füße mit Krallen ── */}
      {[23, 43].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="73.5" rx="6.5" ry="4.5" fill={fur} {...line} />
          {[-2.8, 0, 2.8].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy="76" rx="0.9" ry="1.8" fill={IVORY} {...line} strokeWidth="0.6" />
          ))}
        </g>
      ))}

      {/* ── Kopf mit hellem Gesicht und schrägen Augenstreifen ── */}
      <path d="M33,23 C44,23 51,30 51,40 C51,50 43,56 33,56 C23,56 15,50 15,40 C15,30 22,23 33,23 Z" fill={fur} {...line} />
      <path d="M33,28 C37,25 47,30 47,40 C47,49 41,53 33,53 C25,53 19,49 19,40 C19,30 29,25 33,28 Z" fill={light} />
      <path d="M28,34 C22,34 17,40 17,46 C22,48 29,44 31,39 C32,36 31,34 28,34 Z M38,34 C44,34 49,40 49,46 C44,48 37,44 35,39 C34,36 35,34 38,34 Z" fill={mask} />
      {!(mood === 'neutral' && blinking) && [25.5, 40.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="39.5" rx="3.6" ry="4" fill="white" />
      ))}
      <ellipse cx="33" cy="44.5" rx="3.2" ry="2.2" fill={OUTLINE} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 26 }} right={{ x: 61, y: 28 }} />
      <PetSun mood={mood} cx={63} cy={25} />
      <PetSweat isHot={isHot} x={3} y={20} />

      <Face mood={mood} blinking={blinking} eyeY={39.5} eyeDx={7.5} mouthY={48.5} />
      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={49} rx={3.2} ry={2.2} />
      <PetScarf mood={mood} x={17} y={53} width={32} knotCx={46} knotCy={60} />
    </PetSvg>
  );
}
