/**
 * Robbe im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: runder Kopf ohne Ohren, Schnauzbart, Vorderflossen und gegabelte Schwanzflosse.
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
  cold:    '#aab8c8',
  neutral: '#93a4b8',
  warm:    '#b0a294',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#e8edf3',
  neutral: '#e7ebf0',
  warm:    '#efe6da',
};

const SPOT: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#8d9cb0',
  neutral: '#74869c',
  warm:    '#93857a',
};

export function SealV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const spot = SPOT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Kopf und Körper in einem Umriss ── */}
      <path d="M33,15 C45,15 52,24 52,35 C52,42 50,46 52,54 C55,66 52,75 42,75 L24,75 C14,75 11,66 14,54 C16,46 14,42 14,35 C14,24 21,15 33,15 Z" fill={fur} {...line} />
      <path d="M33,54 C39,54 41,61 41,67 C41,72 37,74 33,74 C29,74 25,72 25,67 C25,61 27,54 33,54 Z" fill={light} />

      {/* ── Gegabelte Schwanzflosse, innen offen: geht ohne Linie in den Körper über ── */}
      <path d="M52.8,58 C53.6,65.5 59,65.5 65,60 C67,66 65,69 61,70 C65,71 66,74 65,78 C58,79 49,77 43,75" fill={fur} {...line} />

      {/* ── Fellflecken ── */}
      <g fill={spot}>
        <ellipse cx="27" cy="21" rx="2.4" ry="1.8" />
        <ellipse cx="34" cy="19" rx="1.6" ry="1.2" />
        <ellipse cx="47" cy="55" rx="1.8" ry="2.4" />
        <ellipse cx="18" cy="58" rx="1.6" ry="2" />
      </g>

      {/* ── Vorderflossen, oben offen und so mit dem Körper verbunden ── */}
      <path d="M21,55 C20,64 16,70 8,73 C8,78 18,80 25,76 C29,72 30,65 28,59" fill={fur} {...line} />
      <path d="M45,55 C46,64 50,70 58,73 C58,78 48,80 41,76 C37,72 36,65 38,59" fill={fur} {...line} />
      <path d="M12,75.5 L15,74 M16,77 L18.5,75 M54,75.5 L51,74 M50,77 L47.5,75" {...line} strokeWidth="1" />

      {/* ── Schnauze mit Nase und Barthaaren ── */}
      <ellipse cx="28.8" cy="43.5" rx="5.8" ry="4.8" fill={light} />
      <ellipse cx="37.2" cy="43.5" rx="5.8" ry="4.8" fill={light} />
      <ellipse cx="33" cy="39.5" rx="3" ry="2.2" fill={OUTLINE} />
      <path d="M23,42 L10,39.5 M23,45 L10,45.5 M43,42 L56,39.5 M43,45 L56,45.5" {...line} strokeWidth="0.9" opacity="0.55" />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 61, y: 20 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={16} />

      <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={9} mouthY={44.5} />
      <PetBlush mood={mood} leftCx={19} rightCx={47} cy={39} rx={3.2} ry={2.3} />
      <PetScarf mood={mood} x={15} y={50} width={36} knotCx={48} knotCy={57} />
    </PetSvg>
  );
}
