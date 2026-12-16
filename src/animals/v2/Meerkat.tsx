/**
 * Erdmännchen im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: aufrechte Wächter-Pose, dunkle Augenflecken, spitze Schnauze, Schwanz mit dunkler Spitze.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE } from '../../shared';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#d8d0c0',
  neutral: '#d9b27c',
  warm:    '#d6a161',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#f1ede4',
  neutral: '#f8e8c8',
  warm:    '#fbe4b8',
};

const DARK: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#8f8377',
  neutral: '#7d5a3a',
  warm:    '#75502f',
};

export function MeerkatV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const dark = DARK[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanz mit dunkler Spitze ── */}
      <path d="M40,71 C50,74 56,68 55,59 C54,54 55,51 58,48" {...line} strokeWidth="6.5" />
      <path d="M40,71 C50,74 56,68 55,59 C54,54 55,51 58,48" stroke={fur} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M56,50 L58,48" stroke={dark} strokeWidth="3.6" strokeLinecap="round" />

      {/* ── Schlanker, aufrechter Körper mit hellem Bauch ── */}
      <path d="M25,40 C22,50 20,62 23,70 C25,74 29,74 33,74 C37,74 41,74 43,70 C46,62 44,50 41,40 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="59" rx="6.5" ry="12" fill={light} />

      {/* ── Füße ── */}
      {[25, 41].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="74" rx="6" ry="3.5" fill={fur} {...line} />
          <path d={`M${cx - 2},75.5 L${cx - 2},77 M${cx + 2},75.5 L${cx + 2},77`} {...line} strokeWidth="1" />
        </g>
      ))}

      {/* ── Pfötchen vor der Brust ── */}
      <path d="M24,47 C22,55 26,58 31,57 C33,55 32,52 29,52 C28,51 28,49 28,46 M42,47 C44,55 40,58 35,57 C33,55 34,52 37,52 C38,51 38,49 38,46" fill={fur} {...line} />

      {/* ── Ohren ── */}
      {[19.5, 46.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="22" rx="4" ry="4.5" fill={dark} {...line} />
      ))}

      {/* ── Kopf mit Augenflecken und spitzer Schnauze ── */}
      <path d="M33,13 C43,13 48,20 48,28 C48,35 41,39 37,43 C35,45 31,45 29,43 C25,39 18,35 18,28 C18,20 23,13 33,13 Z" fill={fur} {...line} />
      {[25.5, 40.5].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="26.5" rx="6" ry="6.5" fill={dark} />
          {!(mood === 'neutral' && blinking) && <ellipse cx={cx} cy="26.5" rx="3.8" ry="4.3" fill="white" />}
        </g>
      ))}
      <ellipse cx="33" cy="38" rx="6.5" ry="5" fill={light} />
      <ellipse cx="33" cy="34.5" rx="2.8" ry="2" fill={OUTLINE} />

      <PetSnowflakes mood={mood} left={{ x: 5, y: 16 }} right={{ x: 60, y: 18 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={6} y={22} />

      <Face mood={mood} blinking={blinking} eyeY={26.5} eyeDx={7.5} mouthY={38} />
      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={34} rx={3} ry={2.2} />
      <PetScarf mood={mood} x={21} y={42} width={24} knotCx={43} knotCy={48} small />
    </PetSvg>
  );
}
