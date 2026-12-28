/**
 * Schneeleopard im Retro-Stil
 *
 * Erkennungsmerkmale: helles Fell mit dunklen Rosetten, kleine runde Ohren, sehr dicker langer Schwanz.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#d3e3fa',
  own:    '#e4ded4',
  yellow: '#efe0c8',
};

const SPOT: Record<Shade, string> = {
  blue:   '#5d74a8',
  own:    '#5d504c',
  yellow: '#6b5143',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#fbf8f2',
  yellow: '#fff5e4',
};

export function SnowLeopard({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const spot = SPOT[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Sehr dicker langer Schwanz ── */}
      <path d="M44,71 C58,75 62,66 60,57 C58,48 62,44 66,47" {...line} strokeWidth="13" />
      <path d="M44,71 C58,75 62,66 60,57 C58,48 62,44 66,47" stroke={fur} strokeWidth="10" strokeLinecap="round" fill="none" />
      {[[56, 70], [61, 62], [59.5, 52], [65, 46.5]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" stroke={spot} strokeWidth="1.5" />
      ))}

      {/* ── Kleine runde Ohren ── */}
      {!hatted && [18.5, 47.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="17" r="7" fill={fur} {...line} />
          <circle cx={cx} cy="17" r="3.4" fill={spot} />
        </g>
      ))}

      {/* ── Körper mit heller Brust ── */}
      <path d="M28,46 C20,48 17,56 17,64 C17,70 19,73 22,74 L44,74 C47,73 49,70 49,64 C49,56 46,48 38,46 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="60" rx="7" ry="9" fill={light} />
      {[[22, 56, 2.2], [44, 56, 2.2], [21, 64, 1.7], [45, 64, 1.7]].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} stroke={spot} strokeWidth="1.4" />
      ))}

      {/* ── Hinterpfoten mit Sohlen und Vorderbeine ── */}
      {[{ cx: 17, dir: -1 }, { cx: 49, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="71.5" rx="7.4" ry="6.2" fill={fur} {...line} />
          <ellipse cx={cx + dir * 0.6} cy="73.4" rx="3.2" ry="2.6" fill={spot} opacity="0.7" />
          {[-3.4, 0, 3.4].map((dx) => (
            <circle key={dx} cx={cx + dir * 0.6 + dx} cy={dx === 0 ? 68.3 : 69.4} r="1.3" fill={spot} opacity="0.7" />
          ))}
        </g>
      ))}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},62 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},62`} fill={fur} {...line} />
          <path d={`M${x + 2.8},74.5 L${x + 2.8},76.5 M${x + 5.7},74.5 L${x + 5.7},76.5`} {...line} strokeWidth="0.9" />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={20} y={45} width={26} knotCx={43} knotCy={51} small />

      {/* ── Kopf mit Rosetten und heller Schnauze ── */}
      <path d="M33,15 C45,15 52,23 52,33 C52,42 44,49 33,49 C22,49 14,42 14,33 C14,23 21,15 33,15 Z" fill={fur} {...line} />
      {[[27, 20], [33, 18], [39, 20], [18.5, 32], [47.5, 32]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.6" fill={spot} />
      ))}
      <ellipse cx="33" cy="40" rx="10" ry="7" fill={light} />
      <path d="M30,35 Q33,33.8 36,35 Q35,37.8 33,37.8 Q31,37.8 30,35 Z" fill={OUTLINE} />

      <PetSnowflakes left={{ x: 3, y: 30 }} right={{ x: 62, y: 20 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={28.5} eyeDx={8} mouthY={40} />
      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
