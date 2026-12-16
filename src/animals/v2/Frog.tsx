/**
 * Frosch im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: Augenwülste, breites Maul, angewinkelte Hinterbeine mit Schwimmfüßen.
 */

import type { Look, AnimalProps } from '../../shared';
import { OUTLINE } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#a9d5c4',
  neutral: '#7fd168',
  warm:    '#a6d65a',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#e3f2ec',
  neutral: '#e4f6c9',
  warm:    '#f0f7c4',
};

const DARK: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#7fb3a2',
  neutral: '#57ad4c',
  warm:    '#7fb53c',
};

export function FrogV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const dark = DARK[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Angewinkelte Hinterbeine mit Schwimmfüßen ── */}
      <path d="M22,57 C11,56 5,66 10,73 C6,73 3,76 5,78 C7,79 9,78 10,77 C11,79.5 14,79.5 15,77.5 C17,79 20,78.5 20,76 C20,74 18,73 16,73 L24,70 Z M44,57 C55,56 61,66 56,73 C60,73 63,76 61,78 C59,79 57,78 56,77 C55,79.5 52,79.5 51,77.5 C49,79 46,78.5 46,76 C46,74 48,73 50,73 L42,70 Z" fill={dark} {...line} />

      {/* ── Kopf mit Augenwülsten und Körper in einem Umriss ── */}
      <path d="M9,44 C9,40 10.5,36.5 13,34 C10,27 13,19 22,19 C28,19 31,23 31.5,27 C32.5,26.5 33.5,26.5 34.5,27 C35,23 38,19 44,19 C53,19 56,27 53,34 C56,37 57,40 57,44 C57,52 51,56 45,58 C50,63 49,74 43,75 L23,75 C17,74 16,63 21,58 C15,56 9,52 9,44 Z" fill={fur} {...line} />
      <path d="M33,57 C39,57 43,63 43,68 C43,72 39,74.5 33,74.5 C27,74.5 23,72 23,68 C23,63 27,57 33,57 Z" fill={light} />

      {/* ── Vorderbeine mit runden Zehen ── */}
      <path d="M21.5,59 C21.5,66 21.5,70 18.5,73 C15.5,75 17.5,78 20,77 C20.5,79 23.5,79 24.5,77 C26.5,78.5 29,77 28,74.5 C27.5,72 27,66 27,61 M44.5,59 C44.5,66 44.5,70 47.5,73 C50.5,75 48.5,78 46,77 C45.5,79 42.5,79 41.5,77 C39.5,78.5 37,77 38,74.5 C38.5,72 39,66 39,61" fill={fur} {...line} />

      {/* ── Nasenlöcher und breites Maul ── */}
      <circle cx="30" cy="39" r="1" fill={OUTLINE} />
      <circle cx="36" cy="39" r="1" fill={OUTLINE} />
      {mood === 'neutral' && <path d="M19,44 C25,52 41,52 47,44" {...line} />}
      {mood === 'warm' && (
        <>
          <path d="M20,44 C27,47 39,47 46,44 C44,52 39,55 33,55 C27,55 22,52 20,44 Z" fill="#7f1d1d" {...line} />
          <ellipse cx="33" cy="51.5" rx="6" ry="2.8" fill="#f87171" />
          <path d="M20,44 C27,47 39,47 46,44 C44,52 39,55 33,55 C27,55 22,52 20,44 Z" {...line} />
        </>
      )}
      {mood === 'cold' && <path d="M23,50 C28,45 38,45 43,50" {...line} />}
      {mood === 'frozen' && <path d="M21,48 Q24,45 27,48 Q30,51 33,48 Q36,45 39,48 Q42,51 45,48" {...line} />}

      <PetSnowflakes mood={mood} left={{ x: 4, y: 44 }} right={{ x: 61, y: 46 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={16} />
      {/* ── Große Augäpfel; Pupillen, Brauen und Brille kommen aus Face ── */}
      {mood !== 'warm' && !(mood === 'neutral' && blinking) && [22, 44].map((cx) => (
        <ellipse key={cx} cx={cx} cy="29" rx="6" ry="6.5" fill="white" {...line} />
      ))}

      <Face mood={mood} blinking={blinking} eyeY={29} eyeDx={11} mouthY={46} mouth={false} />
      <PetBlush mood={mood} leftCx={15} rightCx={51} cy={43} rx={3.5} ry={2.5} />
      <PetScarf mood={mood} x={15} y={55} width={36} knotCx={48} knotCy={61} />
    </PetSvg>
  );
}
