/**
 * Schildkröte im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: runder Panzer mit Platten, heller Bauchpanzer, großer Kopf.
 */

import type { Look, AnimalProps } from '../../shared';
import { OUTLINE } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, IVORY, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#b4d9cc',
  neutral: '#97d678',
  warm:    '#b5da68',
};

const SPOT: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#8cbcae',
  neutral: '#6fb556',
  warm:    '#8db846',
};

const SHELL: Record<Look, string> = {
  frozen:  '#7f9bd8',
  cold:    '#8a7d62',
  neutral: '#8a6a38',
  warm:    '#99702f',
};

const BELLY: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#e9e4cc',
  neutral: '#f4e3a1',
  warm:    '#f8e28e',
};

export function TurtleV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const spot = SPOT[mood];
  const shell = SHELL[mood];
  const belly = BELLY[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Panzer mit Platten ── */}
      <path d="M33,34 C50,34 61,47 61,60 C61,70 50,74 33,74 C16,74 5,70 5,60 C5,47 16,34 33,34 Z" fill={shell} {...line} />
      <path d="M11,49 L18,51 L19,60 L12,65 L6,61 M55,49 L48,51 L47,60 L54,65 L60,61 M18,51 L24,42 L20,37 M48,51 L42,42 L46,37" {...line} strokeWidth="1.1" opacity="0.65" />

      {/* ── Hinterbeine mit Krallen ── */}
      {[18, 48].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="7.5" ry="5.5" fill={fur} {...line} />
          {[-3.2, 0, 3.2].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy="75.6" rx="1" ry="1.6" fill={IVORY} {...line} strokeWidth="0.6" />
          ))}
        </g>
      ))}

      {/* ── Bauchpanzer ── */}
      <path d="M33,42 C43,42 47,52 47,61 C47,71 41,75 33,75 C25,75 19,71 19,61 C19,52 23,42 33,42 Z" fill={belly} {...line} />
      <path d="M33,46 L33,75 M20,55 C26,57 40,57 46,55 M20,66 C26,68 40,68 46,66" {...line} strokeWidth="1" opacity="0.45" />

      {/* ── Vorderbeine ── */}
      <path d="M21,49 C13,50 7,58 8,65 C12,68 18,64 22,58 Z M45,49 C53,50 59,58 58,65 C54,68 48,64 44,58 Z" fill={fur} {...line} />

      {/* ── Großer Kopf ── */}
      <path d="M33,13 C45,13 52,20 52,30 C52,40 44,46 33,46 C22,46 14,40 14,30 C14,20 21,13 33,13 Z" fill={fur} {...line} />
      <g fill={spot}>
        <ellipse cx="28" cy="18" rx="2.6" ry="1.8" />
        <ellipse cx="36" cy="17" rx="1.8" ry="1.3" />
      </g>
      <circle cx="31" cy="33" r="0.8" fill={OUTLINE} />
      <circle cx="35" cy="33" r="0.8" fill={OUTLINE} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 61, y: 20 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={16} />

      <Face mood={mood} blinking={blinking} eyeY={28} eyeDx={9} mouthY={37.5} />
      <PetBlush mood={mood} leftCx={19.5} rightCx={46.5} cy={36} rx={3.5} ry={2.5} />
      <PetScarf mood={mood} x={17} y={43} width={32} knotCx={46} knotCy={50} />
    </PetSvg>
  );
}
