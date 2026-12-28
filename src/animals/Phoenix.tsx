/**
 * Phönix im Retro-Stil
 *
 * Erkennungsmerkmale: ausgebreitete Flügel aus Flammenfedern, Flammenschopf, lange Schwanzfedern, goldener Schnabel.
 * Die Flammen sind blau (frozen) bis orangerot (warm).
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

const OUTER: Record<Shade, string> = {
  blue:   '#4f7fe0',
  own:    '#e8493a',
  yellow: '#f0421f',
};

const MIDDLE: Record<Shade, string> = {
  blue:   '#7fb0f5',
  own:    '#f7852b',
  yellow: '#fb8a12',
};

const INNER: Record<Shade, string> = {
  blue:   '#cfe4fd',
  own:    '#fdc93c',
  yellow: '#fedb33',
};

const BEAK: Record<Shade, string> = {
  blue:   '#c9d8f5',
  own:    '#f8b52a',
  yellow: '#ffc21f',
};

const LEFT_WING = 'M24,50 C15,48 6,39 7,22 C3,27 1,31 2,36 C0,34 -1,34 -3,32 C-4,41 0,46 4,48 C2,48 0,48 -2,47 C0,55 6,57 10,57 C8,59 7,59 5,59 C10,65 17,66 23,63 Z';
const LEFT_WING_INNER = 'M22,53 C15,51 9,45 8,35 C6,40 7,44 10,47 C8,47 7,47 5,46 C7,52 11,54 15,54 C14,56 13,56 11,56 C14,60 18,61 22,59 Z';

export function Phoenix({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwindet der Flammenschopf
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const outer = OUTER[tint];
  const middle = MIDDLE[tint];
  const inner = INNER[tint];
  const beak = BEAK[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanzfedern ── */}
      <path d="M27,66 C22,74 12,72 8,81 C15,79 17,81 17,84 C22,80 28,79 30,72 Z M39,66 C44,74 54,72 58,81 C51,79 49,81 49,84 C44,80 38,79 36,72 Z" fill={outer} {...line} />
      <path d="M29,68 C28,76 30,80 33,85 C36,80 38,76 37,68 Z" fill={middle} {...line} />

      {/* ── Ausgebreitete Flügel ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          <path d={LEFT_WING} fill={outer} {...line} />
          <path d={LEFT_WING_INNER} fill={middle} />
        </g>
      ))}

      {/* ── Füße ── */}
      {[27, 39].map((x) => (
        <g key={x}>
          <path d={`M${x},70 L${x},76 M${x - 4},78 L${x},75.8 L${x + 4},78 M${x},75.8 L${x},78.5`} {...line} strokeWidth="3.4" />
          <path d={`M${x},70 L${x},76 M${x - 4},78 L${x},75.8 L${x + 4},78 M${x},75.8 L${x},78.5`} stroke={beak} strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </g>
      ))}

      {/* ── Körper mit heller Brust ── */}
      <path d="M33,42 C43,42 48,52 47,61 C46,70 40,73 33,73 C26,73 20,70 19,61 C18,52 23,42 33,42 Z" fill={middle} {...line} />
      <path d="M33,50 C39,50 42,56 41,62 C40,67 37,70 33,71 C29,70 26,67 25,62 C24,56 27,50 33,50 Z" fill={inner} />

      {/* ── Flammenschopf ── */}
      {!hatted && <>
        <path d="M22,22 C17,18 16,12 18,7 C20,12 23,13 25,13 C24,8 26,4 30,0 C30,6 33,8 35,10 C36,6 39,4 43,3 C41,8 43,11 45,13 C47,11 49,10 51,9 C50,15 48,19 44,22 Z" fill={outer} {...line} />
        <path d="M27,19 C25,15 27,11 29,8 C30,12 33,13 34,15 C36,12 38,11 39,10 C39,14 41,16 40,19 Z" fill={inner} />
      </>}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={21} y={42} width={24} knotCx={42} knotCy={48} small />

      {/* ── Kopf ── */}
      <ellipse cx="33" cy="30" rx="15" ry="14" fill={middle} {...line} />
      <path d="M33,23 C38,23 44,28 44,34 C44,40 39,42.5 33,42.5 C27,42.5 22,40 22,34 C22,28 28,23 33,23 Z" fill={inner} />

      {/* ── Schnabel ── */}
      <path d="M28.5,34.5 C30.5,33 35.5,33 37.5,34.5 C36.5,38 34.5,40.5 33,42 C31.5,40.5 29.5,38 28.5,34.5 Z" fill={beak} {...line} strokeWidth="1.3" />

      <PetSnowflakes left={{ x: 5, y: 10 }} right={{ x: 61, y: 12 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={29} eyeDx={7.5} mouthY={39} mouth={false} />
      <PetBlush mood={mood} leftCx={23} rightCx={43} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
