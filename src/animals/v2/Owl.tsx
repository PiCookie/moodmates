/**
 * Eule im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: Federohren, große Augen im herzförmigen Gesicht, angelegte Flügel.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import { eyesOpen } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';
import { isHatted } from '../../outfit';

const BEAK = '#f2a02b';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#a8703f',
  yellow: '#b57a3c',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#f8e8c8',
  yellow: '#fbe6b8',
};

const WING: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#86552e',
  yellow: '#935e2a',
};

export function OwlV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut wird der Umriss ohne Federohren gezeichnet, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const wing = WING[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Kopf und Körper mit Federohren in einem Umriss ── */}
      <path d={hatted
        ? 'M13,26 C17,19 24,17 33,17 C42,17 49,19 53,26 C56,33 55,41 55,47 C58,64 49,74 33,74 C17,74 8,64 11,47 C11,41 10,33 13,26 Z'
        : 'M13,12 C19,13 24,16 27,19 C31,18 35,18 39,19 C42,16 47,13 53,12 C53,17 52,21 53,26 C56,33 55,41 55,47 C58,64 49,74 33,74 C17,74 8,64 11,47 C11,41 10,33 13,26 C14,21 13,17 13,12 Z'} fill={fur} {...line} />

      {/* ── Herzförmiger Gesichtsschleier ── */}
      <path d="M33,29 C36,21 51,23 51,36 C51,46 42,51 33,48 C24,51 15,46 15,36 C15,23 30,21 33,29 Z" fill={light} />

      {/* ── Bauch mit Federzeichnung ── */}
      <path d="M33,52 C42,52 46,59 46,65 C46,70 41,73 33,73 C25,73 20,70 20,65 C20,59 24,52 33,52 Z" fill={light} />
      <path d="M26,60 L28,62 L30,60 M36,60 L38,62 L40,60 M31,66 L33,68 L35,66" {...line} strokeWidth="1" opacity="0.55" />

      {/* ── Angelegte Flügel ── */}
      <path d="M13,46 C8,56 10,68 19,71 C22,64 20,54 17,48 M53,46 C58,56 56,68 47,71 C44,64 46,54 49,48" fill={wing} {...line} />

      {/* ── Krallenfüße ── */}
      <path d="M21,78 C20,74 22,72 26,72 C30,72 32,74 31,78 C30,79.5 28.5,79 28.5,77 C28,79.5 24,79.5 23.5,77 C23.5,79 22,79.5 21,78 Z M35,78 C34,74 36,72 40,72 C44,72 46,74 45,78 C44,79.5 42.5,79 42.5,77 C42,79.5 38,79.5 37.5,77 C37.5,79 36,79.5 35,78 Z" fill={BEAK} {...line} strokeWidth="1.1" />

      <PetSnowflakes left={{ x: 4, y: 30 }} right={{ x: 61, y: 32 }} />
      <PetSun cx={63} cy={12} />
      {/* ── Große Augäpfel; Pupillen, Brauen und Brille kommen aus Face ── */}
      {!(eyesOpen(mood) && blinking) && [24.5, 41.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="36" rx="6.8" ry="7" fill="white" {...line} />
      ))}

      {/* ── Schnabel ── */}
      <path d="M29.5,42.5 C31,41 35,41 36.5,42.5 C35.5,45 34,47 33,48 C32,47 30.5,45 29.5,42.5 Z" fill={BEAK} {...line} strokeWidth="1.1" />

      <Face mood={mood} blinking={blinking} eyeY={36} eyeDx={8.5} mouthY={48} mouth={false} />
      <PetBlush mood={mood} leftCx={18} rightCx={48} cy={45} rx={3.2} ry={2.3} />
      <PetScarf x={8} y={48} width={50} knotCx={53.5} knotCy={54.5} />
    </PetSvg>
  );
}
