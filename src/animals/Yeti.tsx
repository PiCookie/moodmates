/**
 * Yeti im Retro-Stil
 *
 * Erkennungsmerkmale: zotteliges helles Fell, blaugraues Gesicht, kleine Hörner, große Füße, lange Arme.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#dbe8fb',
  own:    '#f4f8fb',
  yellow: '#fdf5e8',
};

const SKIN: Record<Shade, string> = {
  blue:   '#a3b6e0',
  own:    '#b5d3e6',
  yellow: '#c5d5da',
};

const HORN: Record<Shade, string> = {
  blue:   '#8fa6cf',
  own:    '#c2ab85',
  yellow: '#c9aa7c',
};

// Zotteliger Umriss von Kopf und Körper in einem Stück, damit dazwischen keine Linie entsteht.
const BODY = 'M33,10 C45,10 52,19 52,30 L55,34 L51,35 C52,39 51,42 49,45 C53,50 54,57 53,63 L56,67 L51,68 '
  + 'C50,73 45,76 40,75 L33,73 L26,75 C21,76 16,73 15,68 L10,67 L13,63 C12,57 13,50 17,45 C15,42 14,39 15,35 '
  + 'L11,34 L14,30 C14,19 21,10 33,10 Z';

// Offener Umriss des linken Arms, von der Schulter zur Achsel.
const ARM = 'M18,44 C9,48 3,58 3,69 L6,68 L7,73 L10,69 L13,73 C13,65 15,58 20,52';

export function Yeti({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Hörner
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const skin = SKIN[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Hörner ── */}
      {!hatted && <path d="M21,18 C17,15 16,11 18,7 C19,11 23,12 27,12.5 Z M45,18 C49,15 50,11 48,7 C47,11 43,12 39,12.5 Z" fill={HORN[tint]} {...line} />}

      {/* ── Kopf und Körper ── */}
      <path d={BODY} fill={fur} {...line} />

      {/* ── Lange Arme (links, rechts gespiegelt): Füllung deckt den Körperumriss ab ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          <path d={`${ARM} L22,47 Z`} fill={fur} />
          <path d={ARM} {...line} />
          <ellipse cx="7.5" cy="74" rx="4.8" ry="3.8" fill={skin} {...line} />
        </g>
      ))}

      {/* ── Große Füße mit Zehen ── */}
      {[22, 44].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="75.5" rx="8.5" ry="5" fill={skin} {...line} />
          <path d={`M${cx - 3},77 L${cx - 3},80 M${cx},77.5 L${cx},80.3 M${cx + 3},77 L${cx + 3},80`} {...line} strokeWidth="0.9" />
        </g>
      ))}

      {/* ── Gesicht ── */}
      <path d="M33,23 C37,19 47,20 47,30 C47,40 41,45 33,45 C25,45 19,40 19,30 C19,20 29,19 33,23 Z" fill={skin} />
      <path d="M31,33.5 Q33,32 35,33.5 Q34.5,36 33,36 Q31.5,36 31,33.5 Z" fill="#3d2b1f" />

      <PetSnowflakes left={{ x: 3, y: 22 }} right={{ x: 62, y: 22 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={28.5} eyeDx={7} mouthY={38.5} />
      <PetBlush mood={mood} leftCx={22.5} rightCx={43.5} cy={36} rx={2.8} ry={2.1} />
      <PetScarf x={14} y={43} width={38} knotCx={50} knotCy={49} small />
    </PetSvg>
  );
}
