/**
 * Pferd im Retro-Stil
 *
 * Erkennungsmerkmale: braunes Fell, dunkle Mähne und Schweif, Blesse, helle Schnauze, Hufe.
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
  blue:   '#a3b6e0',
  own:    '#b5713f',
  yellow: '#c2753a',
};

const MANE: Record<Shade, string> = {
  blue:   '#5d74a8',
  own:    '#4a2c1d',
  yellow: '#57301b',
};

const MUZZLE: Record<Shade, string> = {
  blue:   '#dce8fb',
  own:    '#edc9a4',
  yellow: '#f3c99c',
};

const BLAZE: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#fdf3e3',
  yellow: '#fff0d8',
};

export function Horse({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const mane = MANE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Langer Schweif ── */}
      <path d="M46,58 C59,54 66,62 63,75 C60,71 58,73 58,77 C52,73 53,64 46,64 Z" fill={mane} {...line} />

      {/* ── Mähne seitlich am Hals ── */}
      <path d="M24,20 C13,26 11,38 17,44 C13,47 13,52 17,55 C21,55 24,53 26,50 Z" fill={mane} {...line} />

      {/* ── Ohren ── */}
      {!hatted && <>
        <path d="M22,23 C17,17 16,9 18,6 C23,7 28,13 29,18 Z M44,23 C49,17 50,9 48,6 C43,7 38,13 37,18 Z" fill={fur} {...line} />
        <path d="M22,18 C20,15 19.5,12 19.5,10.5 C22,11.5 24,14 25,17 Z M44,18 C46,15 46.5,12 46.5,10.5 C44,11.5 42,14 41,17 Z" fill={MUZZLE[tint]} />
      </>}

      {/* ── Körper ── */}
      <path d="M22,48 C15,56 13,68 19,74 L47,74 C53,68 51,56 44,48 Z" fill={fur} {...line} />

      {/* ── Hinterhufe ── */}
      {[{ cx: 16.5, dir: -1 }, { cx: 49.5, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="7" ry="5.2" fill={fur} {...line} />
          <ellipse cx={cx + dir * 2.4} cy="73" rx="3.6" ry="3.4" fill={mane} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Vorderbeine mit Hufen ── */}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},58 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},58`} fill={fur} {...line} />
          <path d={`M${x},71.5 L${x + 8.5},71.5 L${x + 8.5},73.5 C${x + 8},77.5 ${x + 0.5},77.5 ${x},73.5 Z`} fill={mane} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={17} y={48} width={32} knotCx={46} knotCy={54} />

      {/* ── Kopf mit Blesse und Schnauze ── */}
      <path d="M33,15 C43,15 49,22 49,31 C49,38 45,41 44,45 C43,51 38,54 33,54 C28,54 23,51 22,45 C21,41 17,38 17,31 C17,22 23,15 33,15 Z" fill={fur} {...line} />
      <path d="M31,17 C35,17 36,20 36,24 C35,30 35,36 37,40 L29,40 C31,36 31,30 30,24 C30,20 30,18 31,17 Z" fill={BLAZE[tint]} />
      <ellipse cx="33" cy="46" rx="10.5" ry="7.5" fill={MUZZLE[tint]} />
      {[29, 37].map((cx) => (
        <ellipse key={cx} cx={cx} cy="43.5" rx="1.2" ry="1.6" fill={OUTLINE} opacity="0.75" />
      ))}

      {/* ── Stirnschopf ── */}
      <path d="M24,19 C27,11 40,11 43,19 C39,18 38,19 39,23 C35,21 34,22 34,25 C30,22 26,22 24,19 Z" fill={mane} {...line} strokeWidth="1.2" />

      <PetSnowflakes left={{ x: 4, y: 12 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={8} mouthY={47.5} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={38} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
