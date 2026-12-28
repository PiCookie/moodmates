/**
 * Känguru im Retro-Stil
 *
 * Erkennungsmerkmale: lange aufrechte Ohren, schmale Schnauze, Beutel mit Jungtier am Bauch,
 * große Hinterfüße, kräftiger Schwanz.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE, PINK } from '../shared';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#c6d8f2',
  own:    '#c98a52',
  yellow: '#d39655',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#f2dcc0',
  yellow: '#f6e2bc',
};

export function Kangaroo({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Kräftiger Schwanz ── */}
      <path d="M41,70 C52,74 59,69 58,60 C57,55 58,52 61,49" {...line} strokeWidth="8" />
      <path d="M41,70 C52,74 59,69 58,60 C57,55 58,52 61,49" stroke={fur} strokeWidth="5" strokeLinecap="round" />

      {/* ── Lange Ohren (hinter dem Kopf) ── */}
      {!hatted && [22.5, 43.5].map((cx, i) => (
        <g key={cx} transform={`rotate(${i === 0 ? -10 : 10} ${cx} 20)`}>
          <ellipse cx={cx} cy="10" rx="3.6" ry="10" fill={fur} {...line} />
          <ellipse cx={cx} cy="10.5" rx="1.7" ry="6.6" fill={PINK} />
        </g>
      ))}

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M33,39 C27.5,39 24,43 22,49 C19,58 17,66 20,72 C23,75 43,75 46,72 C49,66 47,58 44,49 C42,43 38.5,39 33,39 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="60" rx="8" ry="13" fill={light} />

      {/* ── Beutel mit Jungtier ── */}
      <circle cx="33" cy="58.5" r="4.3" fill={fur} {...line} strokeWidth="1.2" />
      <ellipse cx="31.2" cy="57.8" rx="0.9" ry="1.1" fill={OUTLINE} />
      <ellipse cx="34.8" cy="57.8" rx="0.9" ry="1.1" fill={OUTLINE} />
      <path d="M24.5,58.5 C27,67 39,67 41.5,58.5" fill={light} stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M24.5,58.5 C27,59.5 29,59 30,58 M41.5,58.5 C39,59.5 37,59 36,58" {...line} strokeWidth="1.2" />

      {/* ── Große Hinterfüße ── */}
      {[22.5, 43.5].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="74" rx="8" ry="3.4" fill={fur} {...line} />
          <path d={`M${cx - 2.5},75.6 L${cx - 2.5},77.2 M${cx + 2.5},75.6 L${cx + 2.5},77.2`} {...line} strokeWidth="1" />
        </g>
      ))}

      {/* ── Kleine Ärmchen vor der Brust ── */}
      <path d="M26,45 C23.5,50 25,53.5 29.5,52.5 C31,51 30,49 28,49 C27.5,48 27.5,46.5 27.5,44.5 M40,45 C42.5,50 41,53.5 36.5,52.5 C35,51 36,49 38,49 C38.5,48 38.5,46.5 38.5,44.5" fill={fur} {...line} />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={22} y={39} width={22} knotCx={42} knotCy={45} small />

      {/* ── Kopf mit heller Schnauze ── */}
      <path d="M33,14 C42,14 47,20 47,28 C47,35 41,39.5 37.5,43 C35.5,45 30.5,45 28.5,43 C25,39.5 19,35 19,28 C19,20 24,14 33,14 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="37.5" rx="7.2" ry="6" fill={light} />
      <ellipse cx="33" cy="33.5" rx="3" ry="2.1" fill={OUTLINE} />
      <path d="M33,35.5 L33,38" {...line} strokeWidth="1.1" />

      <PetSnowflakes left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={25.5} eyeDx={7.5} mouthY={40} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={33} rx={3} ry={2.2} />
    </PetSvg>
  );
}
