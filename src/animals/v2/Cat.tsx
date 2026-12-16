/**
 * Katze im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: spitze Ohren, Stirnstreifen, Schnurrhaare, hochgebogener Schwanz.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { PINK } from '../../shared';
import { Face, FrontLegs, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#e6ebf2',
  neutral: '#f7ebdb',
  warm:    '#fdedc4',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#f4f7fa',
  neutral: '#fffaf2',
  warm:    '#fff8e1',
};

const ACCENT: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#a7b4c4',
  neutral: '#d99a5b',
  warm:    '#e08a3c',
};

export function CatV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const accent = ACCENT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanz: dicke Linie mit Umriss, geringelte Spitze ── */}
      <path d="M45,70 C57,73 63,65 59,55 C57,50 58,46 62,46" {...line} strokeWidth="9" />
      <path d="M45,70 C57,73 63,65 59,55 C57,50 58,46 62,46" stroke={fur} strokeWidth="6" strokeLinecap="round" />
      <path d="M59,50 C59,47 60,46 62,46" stroke={accent} strokeWidth="6" strokeLinecap="round" />

      {/* ── Körper mit hellem Latz ── */}
      <path d="M23,46 C17,55 13,68 19,74 L47,74 C53,68 49,55 43,46 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="58" rx="7.5" ry="8" fill={light} />

      {/* ── Hinterpfoten ── */}
      {[17, 49].map((cx) => (
        <ellipse key={cx} cx={cx} cy="72" rx="6.5" ry="4.5" fill={fur} {...line} />
      ))}

      <FrontLegs fur={fur} top={61} />

      {/* ── Ohren ── */}
      <path d="M15,33 C13,24 14,14 17,11 C21,11 28,17 31,21 Z M51,33 C53,24 52,14 49,11 C45,11 38,17 35,21 Z" fill={fur} {...line} />
      <path d="M17.5,26 C17,21 17.5,17 19,15.5 C21.5,16.5 25,19 26.5,21 Z M48.5,26 C49,21 48.5,17 47,15.5 C44.5,16.5 41,19 39.5,21 Z" fill={PINK} />

      {/* ── Kopf mit Stirnstreifen und Schnauze ── */}
      <path d="M33,18 C46,18 53,26 53,36 C53,47 44,52 33,52 C22,52 13,47 13,36 C13,26 20,18 33,18 Z" fill={fur} {...line} />
      <path d="M33,19.5 L33,25 M27.5,20.5 L29,24.5 M38.5,20.5 L37,24.5" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="33" cy="43.5" rx="9.5" ry="6" fill={light} />
      <path d="M30.8,40 Q33,39 35.2,40 Q34.4,42.6 33,42.8 Q31.6,42.6 30.8,40 Z" fill={PINK} {...line} strokeWidth="1" />

      {/* ── Schnurrhaare ── */}
      <path d="M19,42 L7,40 M19,45 L8,47 M47,42 L59,40 M47,45 L58,47" {...line} strokeWidth="0.9" opacity="0.6" />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 20 }} right={{ x: 61, y: 22 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={30} />

      <Face mood={mood} blinking={blinking} eyeY={33.5} eyeDx={9} mouthY={44.5} />
      <PetBlush mood={mood} leftCx={19} rightCx={47} cy={40} rx={3.5} ry={2.5} />
      <PetScarf mood={mood} x={17} y={49} width={32} knotCx={46} knotCy={56} />
    </PetSvg>
  );
}
