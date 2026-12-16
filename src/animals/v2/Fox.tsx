/**
 * Fuchs im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: spitze Ohren mit dunklen Spitzen, Wangenfell, buschiger Schwanz mit weißer Spitze.
 */

import type { Look, AnimalProps } from '../../shared';
import { OUTLINE } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, FrontLegs, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#d9ab8e',
  neutral: '#f0782a',
  warm:    '#e8691c',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#f5ece6',
  neutral: '#fff4e4',
  warm:    '#fff0da',
};

const DARK: Record<Look, string> = {
  frozen:  '#6f8fd6',
  cold:    '#7a5a4c',
  neutral: '#6b3a22',
  warm:    '#63321b',
};

export function FoxV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const dark = DARK[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Buschiger Schwanz mit weißer Spitze ── */}
      <path d="M42,62 C49,64 55,61 55,55 C55,50 56,46 60,44 C66,50 68,62 63,69 C58,76 49,77 42,75 Z" fill={fur} {...line} />
      <path d="M60,44 C57,45.5 55.5,48.5 55.2,52 L58,51 L59.5,55 L62.5,52.5 L65.3,55.5 C64.5,50.5 62.5,46.5 60,44 Z" fill={light} {...line} />

      {/* ── Körper mit heller Brust ── */}
      <path d="M23,46 C17,56 16,70 23,75 L43,75 C50,70 49,56 43,46 Z" fill={fur} {...line} />
      <path d="M33,48 C39,48 41,55 40,62 C37,65 29,65 26,62 C25,55 27,48 33,48 Z" fill={light} />

      {/* ── Hinterpfoten mit Sohlen ── */}
      {[17, 49].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70.5" rx="7" ry="6.5" fill={fur} {...line} />
          <ellipse cx={cx} cy="72" rx="3.6" ry="3" fill={dark} />
          {[-3, 0, 3].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 66.3 : 67.2} r="1.1" fill={dark} />
          ))}
        </g>
      ))}

      <FrontLegs fur={fur} top={56} />

      {/* ── Spitze Ohren mit dunklen Spitzen ── */}
      <path d="M17,31 C14,23 13,13 16,8 C22,11 28,17 30,22 Z M49,31 C52,23 53,13 50,8 C44,11 38,17 36,22 Z" fill={fur} {...line} />
      <path d="M19,26 C17.5,21 17,17 18,14 C21,16.5 24.5,19.5 26,22 Z M47,26 C48.5,21 49,17 48,14 C45,16.5 41.5,19.5 40,22 Z" fill={light} />
      <path d="M16,8 C15,10 14.3,12.5 14.3,15 L20.5,12 C19,10.5 17.5,9 16,8 Z M50,8 C51,10 51.7,12.5 51.7,15 L45.5,12 C47,10.5 48.5,9 50,8 Z" fill={dark} {...line} strokeWidth="1" />

      {/* ── Kopf mit Wangenfell und heller Maske ── */}
      <path d="M33,19 C43,19 50,25 51,34 L57,42 L50,43 C47,49 41,52 33,52 C25,52 19,49 16,43 L9,42 L15,34 C16,25 23,19 33,19 Z" fill={fur} {...line} />
      <path d="M11.5,41.5 L16,42.5 C19,48.5 25,51 33,51 C41,51 47,48.5 50,42.5 L54.5,41.5 C47,39 39,36 33,41 C27,36 19,39 11.5,41.5 Z" fill={light} />
      <path d="M29.5,40 C30,38.5 36,38.5 36.5,40 C35.5,42.5 34,43.5 33,43.5 C32,43.5 30.5,42.5 29.5,40 Z" fill={OUTLINE} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 61, y: 20 }} />
      <PetSun mood={mood} cx={63} cy={12} />
      <PetSweat isHot={isHot} x={3} y={16} />

      <Face mood={mood} blinking={blinking} eyeY={33} eyeDx={8.5} mouthY={45.5} />
      <PetBlush mood={mood} leftCx={19} rightCx={47} cy={42} rx={3.2} ry={2.3} />
      <PetScarf mood={mood} x={17} y={49} width={32} knotCx={46} knotCy={56} />
    </PetSvg>
  );
}
