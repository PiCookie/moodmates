/**
 * Schnecke im Retro-Stil
 *
 * Erkennungsmerkmale: Schneckenhaus mit Spirale, Stielaugen-Fühler, weicher Kriechfuß.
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

const SKIN: Record<Shade, string> = {
  blue:   '#cfe0f7',
  own:    '#bfe08a',
  yellow: '#cfe07a',
};

const SHELL: Record<Shade, string> = {
  blue:   '#8fabdd',
  own:    '#d98b4a',
  yellow: '#e68a35',
};

const SWIRL: Record<Shade, string> = {
  blue:   '#dce8fb',
  own:    '#f7c98a',
  yellow: '#ffc97a',
};

export function Snail({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Fühler, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const skin = SKIN[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={35} />
      <PetIcicles y={76} />

      {/* ── Haus mit Spirale ── */}
      <circle cx="44" cy="52" r="21" fill={SHELL[tint]} {...line} />
      <path d="M44,52 C47,49 51,53 49,57 C46,62 38,59 38,52 C38,43 49,40 55,46 C62,54 57,68 45,69" stroke={SWIRL[tint]} strokeWidth="3.4" strokeLinecap="round" fill="none" />

      {/* ── Fuß und Hals ── */}
      <path d="M12,40 C10,56 8,64 5,72 C3,78 8,79 16,79 L55,79 C64,79 66,74 62,73 C52,73 42,72 36,66 C33,60 32,52 32,40 Z" fill={skin} {...line} />

      {/* ── Fühler mit Knubbeln ── */}
      {!hatted && ['M14,22 C12,15 10,12 7,9', 'M28,22 C30,15 32,12 35,9'].map((d) => (
        <g key={d}>
          <path d={d} {...line} strokeWidth="4.6" />
          <path d={d} stroke={skin} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      ))}
      {!hatted && [7, 35].map((cx) => <circle key={cx} cx={cx} cy="8.5" r="3.4" fill={skin} {...line} />)}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={9} y={44.5} width={27} knotCx={33} knotCy={50.5} small />

      {/* ── Kopf ── */}
      <ellipse cx="21" cy="33" rx="16" ry="14.5" fill={skin} {...line} />

      <PetSnowflakes left={{ x: -1, y: 22 }} right={{ x: 55, y: 14 }} />
      <PetSun />

      {/* Das Gesicht sitzt links, also um 12 nach links verschoben */}
      <g transform="translate(-12 0)">
        <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={6.5} mouthY={39} />
      </g>
      <PetBlush mood={mood} leftCx={10.5} rightCx={31.5} cy={37.5} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
