/**
 * Löwe im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: gewellte Mähne, runde Ohren, Schwanz mit Quaste, Schnurrhaare.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { PINK } from '../../shared';
import { Face, FrontLegs, line } from './shared';
import { isHatted } from '../../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#fbd46a',
  yellow: '#fcc63f',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fff0c2',
  yellow: '#ffeaa8',
};

const MANE: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#e8782a',
  yellow: '#e4661a',
};

export function LionV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const mane = MANE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanz mit Quaste ── */}
      <path d="M45,70 C57,72 62,66 60,56" {...line} strokeWidth="6" />
      <path d="M45,70 C57,72 62,66 60,56" stroke={fur} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M60,47 C65,52 65,58 60,59 C55,58 55,52 60,47 Z" fill={mane} {...line} />

      {/* ── Körper mit hellem Latz ── */}
      <path d="M22,48 C16,56 13,68 19,74 L47,74 C53,68 50,56 44,48 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="61" rx="7.5" ry="8" fill={light} />

      {/* ── Hinterpfoten ── */}
      {[17, 49].map((cx) => (
        <ellipse key={cx} cx={cx} cy="72" rx="6.5" ry="4.5" fill={fur} {...line} />
      ))}

      <FrontLegs fur={fur} top={61} />

      {/* ── Mähne ── */}
      <path d="M33,14 A5.8,5.8 0 0 1 42.8,16.4 A5.8,5.8 0 0 1 50.3,23.1 A5.8,5.8 0 0 1 53.8,32.5 A5.8,5.8 0 0 1 52.6,42.4 A5.8,5.8 0 0 1 46.9,50.7 A5.8,5.8 0 0 1 38,55.4 A5.8,5.8 0 0 1 28,55.4 A5.8,5.8 0 0 1 19.1,50.7 A5.8,5.8 0 0 1 13.4,42.4 A5.8,5.8 0 0 1 12.2,32.5 A5.8,5.8 0 0 1 15.7,23.1 A5.8,5.8 0 0 1 23.2,16.4 A5.8,5.8 0 0 1 33,14 Z" fill={mane} {...line} />

      {/* ── Ohren ── */}
      {!hatted && [20, 46].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="22" r="6" fill={fur} {...line} />
          <circle cx={cx} cy="22" r="3" fill={PINK} />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={17} y={47.5} width={32} knotCx={46} knotCy={54.5} />

      {/* ── Kopf mit Schnauze ── */}
      <path d="M33,21 C43,21 49,27 49,36 C49,47 42,52 33,52 C24,52 17,47 17,36 C17,27 23,21 33,21 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="44" rx="9.5" ry="6.5" fill={light} />
      <path d="M29.8,40 Q33,38.6 36.2,40 Q35,43 33,43.3 Q31,43 29.8,40 Z" fill="#92400e" {...line} strokeWidth="1" />
      <path d="M21,43 L11,41 M21,46 L12,48 M45,43 L55,41 M45,46 L54,48" {...line} strokeWidth="0.9" opacity="0.55" />

      <PetSnowflakes left={{ x: 4, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun cx={8} cy={10} />

      <Face mood={mood} blinking={blinking} eyeY={33} eyeDx={8} mouthY={45.5} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={40} rx={3.2} ry={2.4} />
    </PetSvg>
  );
}
