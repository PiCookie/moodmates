/**
 * Giraffe im Retro-Stil
 *
 * Erkennungsmerkmale: langer Hals, braune Flecken, zwei Hörnchen mit Knubbeln, breite helle Schnauze.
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
  blue:   '#dbe8fb',
  own:    '#fbd15c',
  yellow: '#fcc53f',
};

const SPOT: Record<Shade, string> = {
  blue:   '#8fabdd',
  own:    '#b9702f',
  yellow: '#b7621f',
};

const MUZZLE: Record<Shade, string> = {
  blue:   '#eef4ff',
  own:    '#ffeab8',
  yellow: '#ffe4a6',
};

export function Giraffe({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Hörnchen, sonst ragen sie dahinter heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const spot = SPOT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanz mit Quaste ── */}
      <path d="M45,62 C54,56 60,56 60,61" {...line} />
      <path d="M60,58 C65,61 64,68 60,69 C56,67 56,61 60,58 Z" fill={spot} {...line} strokeWidth="1.2" />

      {/* ── Körper und langer Hals ── */}
      <path d="M28,28 L27,54 C18,58 16,68 19,74 L47,74 C50,68 48,58 39,54 L38,28 Z" fill={fur} {...line} />
      {[[31, 41, 2.6], [35, 49, 3], [23, 63, 3.2], [43, 64, 3.6], [33, 56, 2.6]].map(([cx, cy, r]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={r} ry={r * 0.85} fill={spot} />
      ))}

      {/* ── Hinterbeine mit Hufen ── */}
      {[{ cx: 16.5, dir: -1 }, { cx: 49.5, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="7" ry="5.2" fill={fur} {...line} />
          <ellipse cx={cx + dir * 2.4} cy="73" rx="3.6" ry="3.4" fill={spot} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Vorderbeine mit Hufen ── */}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},62 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},62`} fill={fur} {...line} />
          <path d={`M${x},72 L${x + 8.5},72 L${x + 8.5},73.5 C${x + 8},77.5 ${x + 0.5},77.5 ${x},73.5 Z`} fill={spot} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={23} y={35} width={20} knotCx={40} knotCy={41} small />

      {/* Kopf verkleinert um den Scheitel, damit der Hals lang wirkt */}
      <g transform="translate(33 3) scale(0.78) translate(-33 -3)">
      {/* ── Ohren und Hörnchen ── */}
      <path d="M22,19 C16,13 10,13 7,15 C9,21 15,24 21,24 Z M44,19 C50,13 56,13 59,15 C57,21 51,24 45,24 Z" fill={fur} {...line} />
      {!hatted && [26.5, 39.5].map((cx) => (
        <g key={cx}>
          <path d={`M${cx},15 L${cx},6`} {...line} strokeWidth="4.6" />
          <path d={`M${cx},15 L${cx},6`} stroke={fur} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={cx} cy="5.5" r="3" fill={spot} {...line} />
        </g>
      ))}

      {/* ── Kopf mit breiter Schnauze ── */}
      <path d="M33,11 C42,11 47,18 47,27 C47,32 46,34 46,37 C46,44 40,47 33,47 C26,47 20,44 20,37 C20,34 19,32 19,27 C19,18 24,11 33,11 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="39" rx="11.5" ry="7" fill={MUZZLE[tint]} />
      {[29, 37].map((cx) => (
        <ellipse key={cx} cx={cx} cy="36.5" rx="1.1" ry="1.4" fill={OUTLINE} opacity="0.8" />
      ))}
      <ellipse cx="33" cy="15.5" rx="3" ry="2.2" fill={spot} />

      <Face mood={mood} blinking={blinking} eyeY={24.5} eyeDx={7.5} mouthY={40.5} />
      <PetBlush mood={mood} leftCx={23} rightCx={43} cy={32} rx={2.8} ry={2.1} />
      </g>

      <PetSnowflakes left={{ x: 3, y: 6 }} right={{ x: 62, y: 8 }} />
      <PetSun cy={5} />
    </PetSvg>
  );
}
