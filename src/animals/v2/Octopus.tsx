/**
 * Krake im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: großer runder Kopf, sechs eingerollte Tentakel, große Augen.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#c7a9bd',
  neutral: '#f27d9c',
  warm:    '#ee6a8c',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#efe2ea',
  neutral: '#ffd3dd',
  warm:    '#ffc6d2',
};

const SPOT: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#a9899f',
  neutral: '#d95c7e',
  warm:    '#cf4a6e',
};

export function OctopusV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const spot = SPOT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Tentakel (Umriss) ── */}
      <path d="M20,50 C18,62 10,59 6,66 C4,72 10,75 12,70 M25,53 C26,66 17,68 18,74 C20,79 26,76 24,73 M31,54 C32,64 27,70 29,75 M35,54 C34,64 39,70 37,75 M41,53 C40,66 49,68 48,74 C46,79 40,76 42,73 M46,50 C48,62 56,59 60,66 C62,72 56,75 54,70" {...line} strokeWidth="8.5" />

      {/* ── Großer runder Kopf ── */}
      <path d="M33,13 C46,13 55,23 55,39 C55,52 46,59 33,59 C20,59 11,52 11,39 C11,23 20,13 33,13 Z" fill={fur} {...line} />

      {/* ── Tentakel ohne Trennlinie zum Kopf ── */}
      <path d="M20,50 C18,62 10,59 6,66 C4,72 10,75 12,70 M25,53 C26,66 17,68 18,74 C20,79 26,76 24,73 M31,54 C32,64 27,70 29,75 M35,54 C34,64 39,70 37,75 M41,53 C40,66 49,68 48,74 C46,79 40,76 42,73 M46,50 C48,62 56,59 60,66 C62,72 56,75 54,70" stroke={fur} strokeWidth="5.5" strokeLinecap="round" />
      <g fill={light}>
        <circle cx="8" cy="68" r="1.3" />
        <circle cx="20" cy="73.5" r="1.3" />
        <circle cx="46" cy="73.5" r="1.3" />
        <circle cx="58" cy="68" r="1.3" />
      </g>
      <g fill={spot}>
        <ellipse cx="26" cy="21" rx="3" ry="2.2" />
        <ellipse cx="35" cy="18.5" rx="1.8" ry="1.4" />
        <ellipse cx="43" cy="24" rx="2.2" ry="1.7" />
      </g>

      <PetSnowflakes mood={mood} left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun mood={mood} cx={63} cy={12} />
      <PetSweat isHot={isHot} x={3} y={16} />
      {mood !== 'warm' && !(mood === 'neutral' && blinking) && [23.5, 42.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="37" rx="5.2" ry="5.6" fill="white" {...line} />
      ))}

      <Face mood={mood} blinking={blinking} eyeY={37} eyeDx={9.5} mouthY={47} />
      <PetBlush mood={mood} leftCx={18} rightCx={48} cy={46} rx={3.5} ry={2.5} />
      <PetScarf mood={mood} x={15} y={52} width={36} knotCx={49} knotCy={59} />
    </PetSvg>
  );
}
