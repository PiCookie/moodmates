/**
 * Hai im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: hohe Rückenflosse, sichelförmige Schwanzflosse, Kiemen und Zahnreihe.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, IVORY, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#aab4c0',
  neutral: '#8494a8',
  warm:    '#7b8a9e',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#eef1f4',
  neutral: '#f6f8fa',
  warm:    '#fbf8f2',
};

export function SharkV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={66} />

      {/* ── Hohe, spitze Rückenflosse ── */}
      <path d="M25,30 C28,18 36,11 45,9 C42,16 42,25 46,34 Z" fill={fur} {...line} />

      {/* ── Körper mit sichelförmiger Schwanzflosse in einem Umriss ── */}
      <path d="M5,48 C8,35 18,27 30,27 C41,27 47,35 52,43 C55,39 57,30 65,23 C66,33 63,41 59,46 C62,51 63,58 61,66 C55,64 51,59 49,55 C44,63 36,68 27,68 C15,68 6,60 5,48 Z" fill={fur} {...line} />
      <path d="M6,52 C16,57 38,57 49,53.5 C44,62 36,67 27,67 C16,67 9,61 6,52 Z" fill={light} />

      {/* ── Kiemen und Brustflosse ── */}
      <path d="M38,43 Q36,48 38,53 M42,44 Q40,48.5 42,52.5 M46,45 Q44.5,48.5 46,51.5" {...line} strokeWidth="1.1" />
      <path d="M33,57 C35,67 42,73 51,73 C48,68 46,62 45,56" fill={fur} {...line} />

      {/* ── Breites Grinsen mit spitzen Zähnen ── */}
      {(mood === 'neutral' || mood === 'warm') && (
        <>
          <path d="M13,48.5 C19,50.5 27,50.5 33,48.5 C32,56.5 28,60 23,60 C18,60 14,56.5 13,48.5 Z" fill="#7f1d1d" />
          <ellipse cx="23" cy="57" rx="5" ry="2.2" fill="#f87171" />
          <path d="M14.5,49 L17,53 L19,50.5 L21,54 L23,50.8 L25,54 L27,50.5 L29,53 L31.5,49 C27,50.5 19,50.5 14.5,49 Z" fill={IVORY} {...line} strokeWidth="0.9" />
          <path d="M13,48.5 C19,50.5 27,50.5 33,48.5 C32,56.5 28,60 23,60 C18,60 14,56.5 13,48.5 Z" {...line} />
        </>
      )}

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun mood={mood} cx={62} cy={9} />
      <PetSweat isHot={isHot} x={1} y={30} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={39} eyeDx={7.5} mouthY={53} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={46} rx={3} ry={2.2} />
      <g transform="rotate(105 44 48)">
        <PetScarf mood={mood} x={29} y={43} width={35} knotCx={52} knotCy={43} />
      </g>
    </PetSvg>
  );
}
