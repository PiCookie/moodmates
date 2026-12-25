/**
 * Hund im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: Schlappohren, Augenfleck, helle Schnauze mit großer Nase, Zunge (warm).
 */

import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE } from '../../shared';
import { Face, FrontLegs, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#eec48c',
  yellow: '#f2bb72',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fdf1dc',
  yellow: '#fff0d2',
};

const EARS: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#a8693a',
  yellow: '#b06a30',
};

export function DogV2({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const ears = EARS[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanz ── */}
      <path d="M46,66 C54,66 58,60 57,52 C62,54 66,66 48,74 Z" fill={fur} {...line} />

      {/* ── Körper mit hellem Latz ── */}
      <path d="M22,47 C16,55 13,68 19,74 L47,74 C53,68 50,55 44,47 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="59" rx="8.5" ry="8.5" fill={light} />

      {/* ── Hinterpfoten mit Sohlen ── */}
      {[17, 49].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70.5" rx="7" ry="6.5" fill={fur} {...line} />
          <ellipse cx={cx} cy="72" rx="3.6" ry="3" fill={ears} />
          {[-3, 0, 3].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 66.3 : 67.2} r="1.1" fill={ears} />
          ))}
        </g>
      ))}

      <FrontLegs fur={fur} top={61} />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={17} y={47.5} width={32} knotCx={46} knotCy={54.5} />

      {/* ── Kopf mit Augenfleck und Schnauze ── */}
      <path d="M33,16 C45,16 51,24 51,35 C51,47 43,53 33,53 C23,53 15,47 15,35 C15,24 21,16 33,16 Z" fill={fur} {...line} />
      <ellipse cx="42" cy="32" rx="6" ry="7" fill={ears} opacity="0.55" />
      <ellipse cx="33" cy="43.5" rx="11" ry="8" fill={light} />
      <ellipse cx="33" cy="40" rx="4.2" ry="3" fill={OUTLINE} />
      <ellipse cx="31.8" cy="39" rx="1.3" ry="0.8" fill="white" opacity="0.5" />
      <line x1="33" y1="43" x2="33" y2="45.5" {...line} strokeWidth="1.3" />

      {/* ── Zunge (warm) ── */}
      {mood === 'neutral' && warm && <path d="M30,47 C30,53.5 36,53.5 36,47 Z" fill="#f9a8d4" {...line} strokeWidth="1.2" />}

      {/* ── Schlappohren ── */}
      <path d="M22,19 C12,17 6,27 7,39 C7,48 17,49 18,41 C18.5,33 20,26 25,21 Z M44,19 C54,17 60,27 59,39 C59,48 49,49 48,41 C47.5,33 46,26 41,21 Z" fill={ears} {...line} />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 16 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={32} eyeDx={8.5} mouthY={45} />
      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={40} rx={3.5} ry={2.5} />
    </PetSvg>
  );
}
