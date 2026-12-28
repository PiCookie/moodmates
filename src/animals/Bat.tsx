/**
 * Fledermaus im Retro-Stil
 *
 * Erkennungsmerkmale: ausgebreitete Flughäute mit gezacktem Rand, sehr große Ohren, zwei kleine Fangzähne.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, IVORY, line } from './v2/shared';
import { isHatted } from '../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#a3b6e0',
  own:    '#86649c',
  yellow: '#93669a',
};

const WING: Record<Shade, string> = {
  blue:   '#7f93c8',
  own:    '#63467a',
  yellow: '#714778',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#dce8fb',
  own:    '#e6cfe0',
  yellow: '#f3cfd2',
};

export function Bat({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const wing = WING[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Flughäute (linke Seite, rechts gespiegelt) ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          <path d="M24,50 C16,48 8,42 -1,44 C3,49 4,56 2,66 C6,62 10,62 12,66 C14,62 18,62 20,66 C21,63 23,62 26,64 Z" fill={wing} {...line} />
          <path d="M23,51 L2,46 M22,54 L12,64 M24,56 L20,64" {...line} strokeWidth="0.9" opacity="0.5" />
        </g>
      ))}

      {/* ── Sehr große Ohren ── */}
      {!hatted && <>
        <path d="M19,29 C11,20 9,9 11,3 C19,5 27,12 30,19 Z M47,29 C55,20 57,9 55,3 C47,5 39,12 36,19 Z" fill={fur} {...line} />
        <path d="M19,23 C15,18 13.5,12 13.5,9 C18,11 22,15 25,19 Z M47,23 C51,18 52.5,12 52.5,9 C48,11 44,15 41,19 Z" fill={light} />
      </>}

      {/* ── Füße ── */}
      {[28, 38].map((x) => (
        <path key={x} d={`M${x},71 L${x},77 M${x - 3},79 L${x},76.5 L${x + 3},79`} {...line} strokeWidth="2.2" />
      ))}

      {/* ── Runder Körper ── */}
      <ellipse cx="33" cy="60" rx="12.5" ry="13.5" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="7" ry="8" fill={light} />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={21} y={43.5} width={24} knotCx={42} knotCy={49.5} small />

      {/* ── Kopf ── */}
      <ellipse cx="33" cy="31" rx="17" ry="15.5" fill={fur} {...line} />
      <path d="M33,25 C37,21 46,23 46,32 C46,40 40,44 33,44 C26,44 20,40 20,32 C20,23 29,21 33,25 Z" fill={light} />

      {/* ── Fangzähne unter dem Mund ── */}
      {mood === 'neutral' && (
        <path d="M29.5,39.6 L30.8,43 L32,40.6 Z M36.5,39.6 L35.2,43 L34,40.6 Z" fill={IVORY} {...line} strokeWidth="0.8" />
      )}

      <PetSnowflakes left={{ x: 2, y: 22 }} right={{ x: 63, y: 24 }} />
      <PetSun cx={61} cy={28} />

      <Face mood={mood} blinking={blinking} eyeY={30.5} eyeDx={7} mouthY={38} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={36.5} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
