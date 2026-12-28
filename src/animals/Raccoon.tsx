/**
 * Waschbär im Retro-Stil
 *
 * Erkennungsmerkmale: dunkle Augenmaske, spitze Ohren, geringelter Schwanz, dunkle Pfoten.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#b4c6ea',
  own:    '#a39d9c',
  yellow: '#ada096',
};

const DARK: Record<Shade, string> = {
  blue:   '#5d74a8',
  own:    '#57494b',
  yellow: '#60494a',
};

// Heller als die Maske, damit die dunklen Augen darauf sichtbar bleiben.
const LIGHT: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#f4efe8',
  yellow: '#fcf0e0',
};

export function Raccoon({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const dark = DARK[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Geringelter Schwanz ── */}
      <path d="M42,72 C54,76 66,68 66,55 C66,48 57,47 55,53 C55,62 50,65 43,65 Z" fill={fur} {...line} />
      <path d="M65.6,59 L55.2,56.5 L54.5,60.5 L63.8,65 Z M59.5,70.5 L52,64 L48.5,65 L53.5,73 Z M64,50 C61,47.5 57,48.5 55.8,51.5 L65.8,53.5 Z" fill={dark} />

      {/* ── Spitze Ohren ── */}
      {!hatted && <>
        <path d="M17,28 C12,20 12,12 15,9 C21,10 27,15 29,20 Z M49,28 C54,20 54,12 51,9 C45,10 39,15 37,20 Z" fill={fur} {...line} />
        <path d="M18,23 C15.5,19 15.5,15 16.5,13 C20,14 23,17 25,20 Z M48,23 C50.5,19 50.5,15 49.5,13 C46,14 43,17 41,20 Z" fill={dark} />
      </>}

      {/* ── Körper ── */}
      <path d="M28,46 C20,48 17,56 17,64 C17,70 19,73 22,74 L44,74 C47,73 49,70 49,64 C49,56 46,48 38,46 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="8.5" ry="9.5" fill={light} />

      {/* ── Dunkle Hinterpfoten und Hände ── */}
      {[20.5, 45.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="74" rx="7.5" ry="4.2" fill={dark} {...line} />
      ))}
      {/* Arme mit dunklen Händen, vor dem Bauch zusammengeführt */}
      {[{ x: 23, a: -38, hand: 29.5 }, { x: 43, a: 38, hand: 36.5 }].map(({ x, a, hand }) => (
        <g key={x}>
          <ellipse cx={x} cy="56.5" rx="4" ry="8" fill={fur} {...line} transform={`rotate(${a} ${x} 56.5)`} />
          <circle cx={hand} cy="63" r="3.6" fill={dark} {...line} />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={20} y={45.5} width={26} knotCx={43} knotCy={51.5} small />

      {/* ── Kopf mit Augenmaske ── */}
      <path d="M33,17 C45,17 51,25 52,33 L56,37 L50,39 C47,45 40,49 33,49 C26,49 19,45 16,39 L10,37 L14,33 C15,25 21,17 33,17 Z" fill={fur} {...line} />
      <path d="M33,29 C38,20 49,23 50,31 C50,37 43,39 37,35 C35,33.5 31,33.5 29,35 C23,39 16,37 16,31 C17,23 28,20 33,29 Z" fill={dark} />
      {/* helle Augenfelder in der Maske */}
      {[24.5, 41.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="29.5" rx="4.8" ry="4.6" fill={light} />
      ))}
      <ellipse cx="33" cy="41" rx="9" ry="7" fill={light} />
      <ellipse cx="33" cy="36.5" rx="2.6" ry="1.9" fill={OUTLINE} />

      <PetSnowflakes left={{ x: 3, y: 18 }} right={{ x: 62, y: 20 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={29.5} eyeDx={8.5} mouthY={40.5} />
      <PetBlush mood={mood} leftCx={19.5} rightCx={46.5} cy={39} rx={2.6} ry={2} />
    </PetSvg>
  );
}
