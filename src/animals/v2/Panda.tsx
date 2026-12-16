/**
 * Panda im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: schwarze Augenflecken, Ohren, Arme und Beine, hält einen Bambus.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE } from '../../shared';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#e9eef4',
  neutral: '#fbf7ef',
  warm:    '#fdf4d8',
};

const BLACK: Record<Look, string> = {
  frozen:  '#6f8fd6',
  cold:    '#4a4f59',
  neutral: '#3a3330',
  warm:    '#43342c',
};

const PAD: Record<Look, string> = {
  frozen:  '#c3d6f7',
  cold:    '#9ca3af',
  neutral: '#8d807a',
  warm:    '#9b857a',
};

export function PandaV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const black = BLACK[mood];
  const pad = PAD[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Körper ── */}
      <path d="M19,49 C12,57 12,69 19,75 L47,75 C54,69 54,57 47,49 Z" fill={fur} {...line} />

      {/* ── Schwarze Hinterbeine mit Sohlen ── */}
      {[15, 51].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="8" ry="7" fill={black} {...line} />
          <ellipse cx={cx} cy="71.5" rx="4.2" ry="3.3" fill={pad} />
          {[-3.5, 0, 3.5].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 65.6 : 66.6} r="1.3" fill={pad} />
          ))}
        </g>
      ))}

      {/* ── Ohren ── */}
      {[17, 49].map((cx) => (
        <circle key={cx} cx={cx} cy="22" r="7" fill={black} {...line} />
      ))}

      {/* ── Kopf mit Augenflecken ── */}
      <path d="M33,18 C46,18 53,26 53,36 C53,47 44,53 33,53 C22,53 13,47 13,36 C13,26 20,18 33,18 Z" fill={fur} {...line} />
      <ellipse cx="23.5" cy="35" rx="6.5" ry="7.5" fill={black} transform="rotate(30 23.5 35)" />
      <ellipse cx="42.5" cy="35" rx="6.5" ry="7.5" fill={black} transform="rotate(-30 42.5 35)" />
      {!(mood === 'neutral' && blinking) && [24, 42].map((cx) => (
        <ellipse key={cx} cx={cx} cy="34" rx="3.4" ry="3.9" fill="white" />
      ))}
      <ellipse cx="33" cy="42" rx="3.4" ry="2.4" fill={OUTLINE} />
      <line x1="33" y1="44" x2="33" y2="45.5" {...line} strokeWidth="1.3" />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 14 }} right={{ x: 61, y: 16 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={16} />

      <Face mood={mood} blinking={blinking} eyeY={34} eyeDx={9} mouthY={45.5} />
      <PetBlush mood={mood} leftCx={19} rightCx={47} cy={44} rx={3.5} ry={2.5} />
      {/* ── Bambus und schwarze Arme: vor dem Kopf, damit der Halm nicht abgeschnitten wird ── */}
      <path d="M34,75 L56,37" {...line} strokeWidth="6.5" />
      <path d="M34,75 L56,37" stroke="#7fae54" strokeWidth="4" strokeLinecap="round" />
      <path d="M38.2,64.5 L41.4,66.4 M47.2,49 L50.4,50.9" {...line} strokeWidth="1" />
      <path d="M56,37 C55,31 58,27 63,26 C63.5,31 61,36 56,37 Z M54,40.5 C49,37 48,32 49,29 C53.5,31 56,36 54,40.5 Z" fill="#9cc96b" {...line} strokeWidth="1.1" />
      <path d="M17,53 C16,63 23,69 32,67 C35,65 34,60 30,61 C25,62 23,57 24,52 Z M49,53 C50,61 45,65 37,64 C33,63 33,58 37,58 C41,59 43,56 42,52 Z" fill={black} {...line} />

      <PetScarf mood={mood} x={17} y={50} width={32} knotCx={46} knotCy={57} />
    </PetSvg>
  );
}
