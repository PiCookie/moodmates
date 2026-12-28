/**
 * Orang-Utan im Retro-Stil
 *
 * Erkennungsmerkmale: zotteliges rotes Fell, sehr lange Arme, breite Backenwülste.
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
  own:    '#c8581f',
  yellow: '#d5581c',
};

const CHEEK: Record<Shade, string> = {
  blue:   '#8fa6cf',
  own:    '#8a5a48',
  yellow: '#94594a',
};

const SKIN: Record<Shade, string> = {
  blue:   '#dce8fb',
  own:    '#e9bd98',
  yellow: '#f0b98e',
};

// Offener Umriss des linken Arms, von der Schulter über die Zotteln zur Achsel.
const ARM = 'M24,45.5 C14,48 5,58 4,71 L7,69 L8,74 L11,70 L13,74 C13,68 14,65 16.4,62';

export function Orangutan({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwindet der Haarschopf, sonst ragt er oben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const skin = SKIN[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Körper ── */}
      <path d="M28,44 C20,46 16,55 16,64 C16,71 19,74 23,75 L43,75 C47,74 50,71 50,64 C50,55 46,46 38,44 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="8.5" ry="10" fill={skin} />

      {/* ── Füße ── */}
      {[23, 43].map((cx) => (
        <ellipse key={cx} cx={cx} cy="75" rx="7.5" ry="4" fill={skin} {...line} />
      ))}

      {/* ── Sehr lange zottelige Arme bis zum Boden (links, rechts gespiegelt) ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          {/* Füllung reicht in den Körper und verdeckt dort dessen Umriss; umrandet wird nur die Außenseite. */}
          <path d={`${ARM} L27,54 L28,45 Z`} fill={fur} />
          <path d={ARM} {...line} />
          <ellipse cx="8.5" cy="75.5" rx="5" ry="3.8" fill={skin} {...line} />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={14} y={47} width={38} knotCx={50} knotCy={53} small />

      {/* ── Kopf mit breiten Backenwülsten ── */}
      <path d="M33,14 C43,14 49,20 50,27 C56,31 56,40 51,44 C46,49 40,50 33,50 C26,50 20,49 15,44 C10,40 10,31 16,27 C17,20 23,14 33,14 Z" fill={CHEEK[tint]} {...line} />
      {/* Gesicht unter den Haaren, damit die Fransen darüber fallen */}
      <path d="M33,27 C37,22 46,24 46,32 C46,35 44,36 45,39 C45,45 39,47 33,47 C27,47 21,45 21,39 C22,36 20,35 20,32 C20,24 29,22 33,27 Z" fill={skin} />
      <path d="M33,14 C42,14 49,22 48,31 L45.5,24 L42.5,25 L39,19 L36,22.5 L33,18 L30,22.5 L27,19 L23.5,25 L20.5,24 L18,31 C17,22 24,14 33,14 Z" fill={fur} {...line} />
      {!hatted && <path d="M31,14 C31,9 35,7 38,8 C36,9 36,11 39,11 C38,13 37,14 36,15 Z" fill={fur} {...line} />}
      {[31.5, 34.5].map((cx) => (
        <circle key={cx} cx={cx} cy="36.5" r="0.9" fill={OUTLINE} />
      ))}

      <PetSnowflakes left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={6.8} mouthY={40} />
      <PetBlush mood={mood} leftCx={17} rightCx={49} cy={36} rx={3} ry={2.3} />
    </PetSvg>
  );
}
