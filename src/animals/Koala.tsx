/**
 * Koala im Retro-Stil
 *
 * Erkennungsmerkmale: riesige runde Fellohren mit hellem Innenfell, große dunkle Nase, graues Fell,
 * heller Bauch, sitzt aufrecht mit den Armen auf dem Bauch.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Look, string> = {
  frozen:  '#c9d9f0',
  cold:    '#b3bcc6',
  neutral: '#9ea6b0',
  warm:    '#a8a095',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#e4e8ee',
  neutral: '#e9e5df',
  warm:    '#efe6d6',
};

export function Koala({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Große Fellohren (hinter dem Kopf) ── */}
      {[15.5, 50.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="21" r="9.5" fill={fur} {...line} />
          <circle cx={cx} cy="21.5" r="5.6" fill={light} />
        </g>
      ))}

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M33,43 C46,43 52,55 51,66 C50,74 44,75 33,75 C22,75 16,74 15,66 C14,55 20,43 33,43 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63.5" rx="9" ry="9.5" fill={light} />

      {/* ── Hinterbeine mit Sohlen ── */}
      {[19, 47].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="7.5" ry="6.6" fill={fur} {...line} />
          <ellipse cx={cx} cy="71.6" rx="4" ry="3.3" fill={light} />
          {[-3.4, 0, 3.4].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 65.9 : 66.8} r="1.3" fill={light} />
          ))}
        </g>
      ))}

      {/* ── Arme auf dem Bauch ── */}
      <ellipse cx="24.5" cy="61" rx="4.4" ry="7.8" fill={fur} {...line} transform="rotate(-28 24.5 61)" />
      <ellipse cx="41.5" cy="61" rx="4.4" ry="7.8" fill={fur} {...line} transform="rotate(28 41.5 61)" />

      {/* ── Kopf ── */}
      <ellipse cx="33" cy="29" rx="18" ry="15.5" fill={fur} {...line} />

      {/* ── Große Nase ── */}
      <path d="M33,26.5 C37.8,26.5 39.5,30.5 38.6,35 C37.8,38.5 35.5,39.6 33,39.6 C30.5,39.6 28.2,38.5 27.4,35 C26.5,30.5 28.2,26.5 33,26.5 Z" fill={OUTLINE} />
      <ellipse cx="31" cy="30.5" rx="1.5" ry="2.2" fill="white" opacity="0.35" transform="rotate(-12 31 30.5)" />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={2} y={30} />

      <Face mood={mood} blinking={blinking} eyeY={25} eyeDx={10.5} mouthY={41.2} />
      <PetBlush mood={mood} leftCx={17.5} rightCx={48.5} cy={37} rx={3.5} ry={2.5} />
      <PetScarf mood={mood} x={19} y={45.5} width={28} knotCx={44} knotCy={51.5} small />
    </PetSvg>
  );
}
