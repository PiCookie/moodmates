/**
 * Qualle im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: runder Schirm mit Wellensaum, wellige Tentakel.
 */

import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#c7d2fe',
  own:    '#d3a6fb',
  yellow: '#e9a0f4',
};

const DARK: Record<Shade, string> = {
  blue:   '#93a4f0',
  own:    '#a86be8',
  yellow: '#c95fd8',
};

export function JellyfishV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const dark = DARK[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Wellige Tentakel ── */}
      <path d="M17,45 C12,53 20,60 14,70 M27,46 C23,56 31,64 26,76 M39,46 C43,56 35,64 40,76 M49,45 C54,53 46,60 52,70" {...line} strokeWidth="6.8" />
      <path d="M17,45 C12,53 20,60 14,70 M27,46 C23,56 31,64 26,76 M39,46 C43,56 35,64 40,76 M49,45 C54,53 46,60 52,70" stroke={dark} strokeWidth="4" strokeLinecap="round" />

      {/* ── Schirm mit Wellensaum ── */}
      <path d="M8,45 C8,26 19,15 33,15 C47,15 58,26 58,45 C55,50 49,50 45.5,45 C42,50 36.5,50 33,45 C29.5,50 24,50 20.5,45 C17,50 11,50 8,45 Z" fill={fur} {...line} />
      <path d="M15,32 C17,25 22,21 28,19.5" stroke="white" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      <g fill={dark} opacity="0.55">
        <ellipse cx="40" cy="21" rx="2.4" ry="1.8" />
        <ellipse cx="47" cy="26" rx="1.6" ry="1.3" />
        <ellipse cx="35" cy="24" rx="1.2" ry="1" />
      </g>

      <PetSnowflakes left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun cx={63} cy={12} />

      <Face mood={mood} blinking={blinking} eyeY={32} eyeDx={9} mouthY={39} />
      <PetBlush mood={mood} leftCx={17} rightCx={49} cy={38} rx={3.5} ry={2.4} />
      <PetScarf x={6} y={43} width={50} knotCx={55.5} knotCy={49} />
    </PetSvg>
  );
}
