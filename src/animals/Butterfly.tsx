/**
 * Schmetterling im Retro-Stil
 *
 * Erkennungsmerkmale: große gemusterte Flügel, schlanker Körper, eingerollte Fühler.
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

const UPPER: Record<Shade, string> = {
  blue:   '#8fb4ee',
  own:    '#f7892f',
  yellow: '#fb7a17',
};

const LOWER: Record<Shade, string> = {
  blue:   '#b7d0f7',
  own:    '#fbb13c',
  yellow: '#fda51c',
};

const SPOT: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#fff3cf',
  yellow: '#ffeea6',
};

const BODY: Record<Shade, string> = {
  blue:   '#cfe0f7',
  own:    '#8a5a7a',
  yellow: '#94546c',
};

const HEAD: Record<Shade, string> = {
  blue:   '#dce8fb',
  own:    '#fbdcc0',
  yellow: '#fbd0a8',
};

export function Butterfly({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Fühler, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Flügel (linke Seite, rechts gespiegelt) ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          <path d="M29,56 C18,53 4,56 3,66 C2,75 12,80 19,76 C25,72 29,66 31,60 Z" fill={LOWER[tint]} {...line} />
          <path d="M29,50 C27,32 15,22 4,26 C-5,30 -2,46 4,52 C11,58 22,57 29,55 Z" fill={UPPER[tint]} {...line} />
          <circle cx="8" cy="36" r="4.2" fill={SPOT[tint]} {...line} strokeWidth="1.1" />
          <circle cx="14" cy="48" r="2.4" fill={SPOT[tint]} />
          <circle cx="13" cy="68" r="3.4" fill={SPOT[tint]} {...line} strokeWidth="1.1" />
        </g>
      ))}

      {/* ── Schlanker Körper ── */}
      <path d="M33,43 C40,43 41,56 39,66 C38,73 35,77 33,77 C31,77 28,73 27,66 C25,56 26,43 33,43 Z" fill={BODY[tint]} {...line} />
      <path d="M27.5,57 Q33,59.5 38.5,57 M28,63.5 Q33,66 38,63.5 M29.5,70 Q33,72 36.5,70" {...line} strokeWidth="1" opacity="0.6" />

      {/* ── Eingerollte Fühler ── */}
      {!hatted && <path d="M28,17 C26,9 20,4 17,7 C15,10 18,12 20,10 M38,17 C40,9 46,4 49,7 C51,10 48,12 46,10" {...line} />}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={22} y={42.5} width={22} knotCx={41} knotCy={48.5} small />

      {/* ── Kopf ── */}
      <ellipse cx="33" cy="30" rx="14.5" ry="14.5" fill={HEAD[tint]} {...line} />
      <path d="M19,27 C19,13 47,13 47,27 C42,22 38,21 33,23 C28,21 24,22 19,27 Z" fill={BODY[tint]} {...line} strokeWidth="1.2" />

      <PetSnowflakes left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={30.5} eyeDx={6.4} mouthY={37.5} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
