/**
 * Katze im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: spitze Ohren, Stirnstreifen, Schnurrhaare, hochgebogener Schwanz.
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
  own:    '#f7ebdb',
  yellow: '#fdedc4',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fffaf2',
  yellow: '#fff8e1',
};

const ACCENT: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#d99a5b',
  yellow: '#e08a3c',
};

export function CatV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie oben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const accent = ACCENT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanz: dicke Linie mit Umriss, geringelte Spitze ── */}
      <path d="M45,70 C57,73 63,65 59,55 C57,50 58,46 62,46" {...line} strokeWidth="9" />
      <path d="M45,70 C57,73 63,65 59,55 C57,50 58,46 62,46" stroke={fur} strokeWidth="6" strokeLinecap="round" />
      <path d="M59,50 C59,47 60,46 62,46" stroke={accent} strokeWidth="6" strokeLinecap="round" />

      {/* ── Körper mit hellem Latz ── */}
      <path d="M23,46 C17,55 13,68 19,74 L47,74 C53,68 49,55 43,46 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="58" rx="7.5" ry="8" fill={light} />

      {/* ── Hinterpfoten mit Sohlen ── */}
      {[17, 49].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70.5" rx="7" ry="6.5" fill={fur} {...line} />
          <ellipse cx={cx} cy="72" rx="3.6" ry="3" fill={PINK} />
          {[-3, 0, 3].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 66.3 : 67.2} r="1.1" fill={PINK} />
          ))}
        </g>
      ))}

      <FrontLegs fur={fur} top={61} />

      {/* ── Ohren ── */}
      {!hatted && <>
        <path d="M15,33 C13,24 14,14 17,11 C21,11 28,17 31,21 Z M51,33 C53,24 52,14 49,11 C45,11 38,17 35,21 Z" fill={fur} {...line} />
        <path d="M17.5,26 C17,21 17.5,17 19,15.5 C21.5,16.5 25,19 26.5,21 Z M48.5,26 C49,21 48.5,17 47,15.5 C44.5,16.5 41,19 39.5,21 Z" fill={PINK} />
      </>}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={17} y={46.5} width={32} knotCx={46} knotCy={53.5} />

      {/* ── Kopf mit Stirnstreifen und Schnauze ── */}
      <path d="M33,18 C46,18 53,26 53,36 C53,47 44,52 33,52 C22,52 13,47 13,36 C13,26 20,18 33,18 Z" fill={fur} {...line} />
      <path d="M33,19.5 L33,25 M27.5,20.5 L29,24.5 M38.5,20.5 L37,24.5" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="33" cy="43.5" rx="9.5" ry="6" fill={light} />
      <path d="M30.8,40 Q33,39 35.2,40 Q34.4,42.6 33,42.8 Q31.6,42.6 30.8,40 Z" fill={PINK} {...line} strokeWidth="1" />

      {/* ── Schnurrhaare ── */}
      <path d="M19,42 L7,40 M19,45 L8,47 M47,42 L59,40 M47,45 L58,47" {...line} strokeWidth="0.9" opacity="0.6" />

      <PetSnowflakes left={{ x: 4, y: 20 }} right={{ x: 61, y: 22 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={33.5} eyeDx={9} mouthY={44.5} />
      <PetBlush mood={mood} leftCx={19} rightCx={47} cy={40} rx={3.5} ry={2.5} />
    </PetSvg>
  );
}
