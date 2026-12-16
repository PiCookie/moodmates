/**
 * Hamster im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: sehr breite Backentaschen, kleine runde Ohren, hält einen Sonnenblumenkern.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#d3b99b',
  neutral: '#dd9450',
  warm:    '#c98036',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#f2ece4',
  neutral: '#fff3df',
  warm:    '#ffedc9',
};

const PINK = '#eeaa9c';

export function HamsterV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Ohren ── */}
      {[19, 47].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="24" r="6.5" fill={fur} {...line} />
          <circle cx={cx} cy="24" r="3.2" fill={PINK} />
        </g>
      ))}

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M19,50 C13,58 13,70 20,74 L46,74 C53,70 53,58 47,50 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="64" rx="11" ry="9" fill={light} />

      {/* ── Füßchen ── */}
      {[21, 45].map((cx) => (
        <ellipse key={cx} cx={cx} cy="73.5" rx="6" ry="3.5" fill={PINK} {...line} />
      ))}

      {/* ── Kopf mit vollen Backentaschen ── */}
      <path d="M33,20 C43,20 49,26 51,34 C58,37 59,49 51,53 C46,56 40,56 33,56 C26,56 20,56 15,53 C7,49 8,37 15,34 C17,26 23,20 33,20 Z" fill={fur} {...line} />
      <path d="M33,29 C35,36 40,39 46,41 C50,45 48,52 33,52 C18,52 16,45 20,41 C26,39 31,36 33,29 Z" fill={light} />
      <ellipse cx="33" cy="41.5" rx="2.6" ry="1.9" fill={PINK} {...line} strokeWidth="1" />
      <path d="M21,44 L10,43 M21,47 L11,49 M45,44 L56,43 M45,47 L55,49" {...line} strokeWidth="0.9" opacity="0.5" />

      {/* ── Sonnenblumenkern in den Pfötchen ── */}
      <path d="M33,57 C37,61 37,66 33,69 C29,66 29,61 33,57 Z" fill="#6b5b4b" {...line} strokeWidth="1.2" />
      <path d="M33,60 L33,66" stroke="#f8f1de" strokeWidth="1" strokeLinecap="round" />
      <ellipse cx="27.5" cy="63" rx="4" ry="3" fill={PINK} {...line} strokeWidth="1.2" transform="rotate(20 27.5 63)" />
      <ellipse cx="38.5" cy="63" rx="4" ry="3" fill={PINK} {...line} strokeWidth="1.2" transform="rotate(-20 38.5 63)" />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 61, y: 20 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={20} />

      <Face mood={mood} blinking={blinking} eyeY={33} eyeDx={9} mouthY={43.5} />
      <PetBlush mood={mood} leftCx={17} rightCx={49} cy={41} rx={4} ry={2.8} />
      <PetScarf mood={mood} x={16} y={52} width={34} knotCx={47} knotCy={59} />
    </PetSvg>
  );
}
