/**
 * Tiger im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: schwarze Streifen, runde Ohren, Wangenfell, geringelter Schwanz.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE, PINK } from '../../shared';
import { Face, FrontLegs, line } from './shared';
import { isHatted } from '../../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#fba23f',
  yellow: '#f58a24',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fff4e2',
  yellow: '#ffeed2',
};

const STRIPE: Record<Shade, string> = {
  blue:   '#4f6fc4',
  own:    '#4a2c1d',
  yellow: '#43261a',
};

export function TigerV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const stripe = STRIPE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Geringelter Schwanz ── */}
      <path d="M45,70 C57,73 63,65 59,55 C57,50 58,46 62,45" {...line} strokeWidth="9" />
      <path d="M45,70 C57,73 63,65 59,55 C57,50 58,46 62,45" stroke={fur} strokeWidth="6" strokeLinecap="round" />
      <path d="M45,70 C57,73 63,65 59,55 C57,50 58,46 62,45" stroke={stripe} strokeWidth="6" strokeDasharray="3 8" strokeDashoffset="-9" />

      {/* ── Körper mit hellem Latz und Streifen ── */}
      <path d="M23,46 C17,55 13,68 19,74 L47,74 C53,68 49,55 43,46 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="59" rx="7.5" ry="8.5" fill={light} />
      <path d="M18.5,58 L23,59.5 M17,63 L22,64 M47.5,58 L43,59.5 M49,63 L44,64" stroke={stripe} strokeWidth="2" strokeLinecap="round" />

      {/* ── Hinterpfoten mit Sohlen ── */}
      {[17, 49].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70.5" rx="7" ry="6.5" fill={fur} {...line} />
          <ellipse cx={cx} cy="72" rx="3.6" ry="3" fill={OUTLINE} />
          {[-3, 0, 3].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 66.3 : 67.2} r="1.1" fill={OUTLINE} />
          ))}
        </g>
      ))}

      <FrontLegs fur={fur} top={61} />

      {/* ── Runde Ohren ── */}
      {!hatted && [18.5, 47.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="21" r="7" fill={fur} {...line} />
          <circle cx={cx} cy="21" r="3.5" fill={light} />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={17} y={47.5} width={32} knotCx={46} knotCy={54.5} />

      {/* ── Kopf mit Wangenfell, Streifen und Schnauze ── */}
      <path d="M33,18 C46,18 52,26 52,35 L57,40 L51,41 L54,47 C49,47 44,53 33,53 C22,53 17,47 12,47 L15,41 L9,40 L14,35 C14,26 20,18 33,18 Z" fill={fur} {...line} />
      <path d="M33,19.5 L33,26 M27,20.5 L29.5,25 M39,20.5 L36.5,25 M14.5,36.5 L20,37.5 M15,43 L20,42 M51.5,36.5 L46,37.5 M51,43 L46,42" stroke={stripe} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="33" cy="44" rx="10" ry="6.8" fill={light} />
      <path d="M30,40 Q33,38.6 36,40 Q35,43 33,43.2 Q31,43 30,40 Z" fill={PINK} {...line} strokeWidth="1" />

      <PetSnowflakes left={{ x: 4, y: 12 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={33} eyeDx={8.5} mouthY={45} />
      <PetBlush mood={mood} leftCx={20} rightCx={46} cy={40} rx={3.2} ry={2.4} />
    </PetSvg>
  );
}
