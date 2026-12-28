/**
 * Hai im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: hohe Rückenflosse, sichelförmige Schwanzflosse, Kiemen und Zahnreihe.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../../shared';
import { WearContext } from '../../wear';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSnowflakes, PetWrapScarf, PetBlush,
} from '../../petParts';
import { Face, IVORY, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#8494a8',
  yellow: '#7b8a9e',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#f6f8fa',
  yellow: '#fbf8f2',
};

export function SharkV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M33,57 C35,67 42,73 51,73 C48,68 46,62 45,56" fill={fur} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={holding && flipper}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Hohe, spitze Rückenflosse ── */}
      <path d="M25,30 C28,18 36,11 45,9 C42,16 42,25 46,34 Z" fill={fur} {...line} />

      {/* ── Körper mit sichelförmiger Schwanzflosse in einem Umriss ── */}
      <path d="M5,48 C8,35 18,27 30,27 C41,27 47,35 52,43 C55,39 57,30 65,23 C66,33 63,41 59,46 C62,51 63,58 61,66 C55,64 51,59 49,55 C44,63 36,68 27,68 C15,68 6,60 5,48 Z" fill={fur} {...line} />
      <path d="M6,52 C16,57 38,57 49,53.5 C44,62 36,67 27,67 C16,67 9,61 6,52 Z" fill={light} />

      {/* ── Kiemen ── */}
      <path d="M38,43 Q36,48 38,53 M42,44 Q40,48.5 42,52.5 M46,45 Q44.5,48.5 46,51.5" {...line} strokeWidth="1.1" />

      {/* ── Breites Grinsen mit spitzen Zähnen ── */}
      {mood === 'neutral' && (
        <>
          <path d="M13,48.5 C19,50.5 27,50.5 33,48.5 C32,56.5 28,60 23,60 C18,60 14,56.5 13,48.5 Z" fill="#7f1d1d" />
          <ellipse cx="23" cy="57" rx="5" ry="2.2" fill="#f87171" />
          <path d="M14.5,49 L17,53 L19,50.5 L21,54 L23,50.8 L25,54 L27,50.5 L29,53 L31.5,49 C27,50.5 19,50.5 14.5,49 Z" fill={IVORY} {...line} strokeWidth="0.9" />
          <path d="M13,48.5 C19,50.5 27,50.5 33,48.5 C32,56.5 28,60 23,60 C18,60 14,56.5 13,48.5 Z" {...line} />
        </>
      )}

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun cx={62} cy={9} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={39} eyeDx={7.5} mouthY={53} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={46} rx={3} ry={2.2} />
      <PetWrapScarf
        band="M37,30 C47,37 51,54 39,65"
        tail="M48,46 C54,47 57,52 56.5,59"
        fringe="M54,60.5 L52.5,64.5 M56.5,61.5 L56.5,66 M59,60.5 L60.5,64.5"
      />
      {/* Brustflosse zuletzt, damit sie über dem Schal liegt */}
      {flipper}
    </PetSvg>
  );
}
