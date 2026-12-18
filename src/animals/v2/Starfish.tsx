/**
 * Seestern im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: fünf rundliche Arme mit hellen Punkten, fröhliches Gesicht in der Mitte.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#d9a89a',
  neutral: '#fb7f5c',
  warm:    '#f96d47',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#f3ded6',
  neutral: '#ffd2a6',
  warm:    '#ffc795',
};

export function StarfishV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Fünf rundliche Arme in einem Umriss ── */}
      <path d="M24.8,35.7 C26.5,32.4 26.0,26.0 27.5,21.0 C29.5,14.0 36.5,14.0 38.5,21.0 C40.0,26.0 39.5,32.4 41.2,35.7 C44.9,36.3 50.8,33.9 56.0,33.7 C63.3,33.5 65.5,40.1 59.4,44.2 C55.1,47.2 48.9,48.7 46.3,51.3 C46.9,55.0 51.0,59.9 52.7,64.8 C55.2,71.6 49.6,75.8 43.8,71.3 C39.7,68.1 36.3,62.7 33.0,61.0 C29.7,62.7 26.3,68.1 22.2,71.3 C16.4,75.8 10.8,71.6 13.3,64.8 C15.0,59.9 19.1,55.0 19.7,51.3 C17.1,48.7 10.9,47.2 6.6,44.2 C0.5,40.1 2.7,33.5 10.0,33.7 C15.2,33.9 21.1,36.3 24.8,35.7 Z" fill={fur} {...line} />
      <g fill={light}>
        <circle cx="33.0" cy="27.0" r="1.7" />
        <circle cx="33.0" cy="21.5" r="1.2" />
        <circle cx="52.0" cy="40.8" r="1.7" />
        <circle cx="57.3" cy="39.1" r="1.2" />
        <circle cx="44.8" cy="63.2" r="1.7" />
        <circle cx="48.0" cy="67.6" r="1.2" />
        <circle cx="21.2" cy="63.2" r="1.7" />
        <circle cx="18.0" cy="67.6" r="1.2" />
        <circle cx="14.0" cy="40.8" r="1.7" />
        <circle cx="8.7" cy="39.1" r="1.2" />
      </g>

      <PetSnowflakes mood={mood} left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun mood={mood} cx={63} cy={12} />
      <PetSweat isHot={isHot} x={3} y={16} />

      <Face mood={mood} blinking={blinking} eyeY={44} eyeDx={7.5} mouthY={52} />
      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={50} rx={3.2} ry={2.3} />
      <PetScarf mood={mood} x={15.5} y={55.5} width={32} knotCx={44.5} knotCy={60.5} />
    </PetSvg>
  );
}
