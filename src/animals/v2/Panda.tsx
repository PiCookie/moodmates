/**
 * Panda im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: schwarze Augenflecken, Ohren, Arme und Beine, hält einen Bambus.
 */

import { useContext, useId } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE, eyesOpen } from '../../shared';
import { Face, line } from './shared';
import { isHatted } from '../../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#fbf7ef',
  yellow: '#fdf4d8',
};

const BLACK: Record<Shade, string> = {
  blue:   '#6f8fd6',
  own:    '#3a3330',
  yellow: '#43342c',
};

const PAD: Record<Shade, string> = {
  blue:   '#c3d6f7',
  own:    '#8d807a',
  yellow: '#9b857a',
};

const HEAD = 'M33,18 C46,18 53,26 53,36 C53,47 44,53 33,53 C22,53 13,47 13,36 C13,26 20,18 33,18 Z';

export function PandaV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren
  const { head: headwear, hand } = useContext(WearContext).outfit ?? {};
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const black = BLACK[tint];
  const pad = PAD[tint];
  const headClip = useId();
  // Mit Mikrofon oder Schirm in der Hand legt er den Bambus weg
  const bamboo = hand === undefined && (
    <>
      <path d="M34,75 L56,37" {...line} strokeWidth="6.5" />
      <path d="M34,75 L56,37" stroke="#7fae54" strokeWidth="4" strokeLinecap="round" />
      <path d="M38.2,64.5 L41.4,66.4 M47.2,49 L50.4,50.9" {...line} strokeWidth="1" />
      <path d="M56,37 C55,31 58,27 63,26 C63.5,31 61,36 56,37 Z M54,40.5 C49,37 48,32 49,29 C53.5,31 56,36 54,40.5 Z" fill="#9cc96b" {...line} strokeWidth="1.1" />
    </>
  );

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Körper ── */}
      <path d="M19,49 C12,57 12,69 19,75 L47,75 C54,69 54,57 47,49 Z" fill={fur} {...line} />

      {/* ── Schwarze Hinterbeine mit Sohlen ── */}
      {[15, 51].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="8" ry="7" fill={black} {...line} />
          <ellipse cx={cx} cy="71.5" rx="4.2" ry="3.3" fill={pad} />
          {[-3.5, 0, 3.5].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 65.6 : 66.6} r="1.3" fill={pad} />
          ))}
        </g>
      ))}

      {/* ── Ohren ── */}
      {!hatted && [17, 49].map((cx) => (
        <circle key={cx} cx={cx} cy="22" r="7" fill={black} {...line} />
      ))}

      {/* ── Schwarze Arme, Schal, davor der Bambus; die linke Pfote des Pandas umfasst ihn ── */}
      <path d="M17,53 C16,63 23,69 32,67 C35,65 34,60 30,61 C25,62 23,57 24,52 Z M49,53 C50.5,59 48.5,64 43,65 L40.5,59 C43,57.5 43,55 42,52 Z" fill={black} {...line} />
      {/* Schal vor den Armen, hinter Bambus und Kopf */}
      <PetScarf x={14} y={46.5} width={38} knotCx={49} knotCy={53.5} />
      {bamboo}
      <path d="M38.5,59.5 C40,56.5 45.5,56.5 47,59.5 C48.5,63 46,66 42.5,66 C39,66 37,62.5 38.5,59.5 Z" fill={black} {...line} />

      {/* ── Kopf mit Augenflecken ── */}
      <path d={HEAD} fill={fur} {...line} />
      <ellipse cx="23.5" cy="35" rx="6.5" ry="7.5" fill={black} transform="rotate(30 23.5 35)" />
      <ellipse cx="42.5" cy="35" rx="6.5" ry="7.5" fill={black} transform="rotate(-30 42.5 35)" />
      {(eyesOpen(mood) ? !blinking : mood === 'frozen') && [24, 42].map((cx) => (
        <ellipse key={cx} cx={cx} cy="34" rx="3.4" ry="3.9" fill="white" />
      ))}
      <ellipse cx="33" cy="42" rx="3.4" ry="2.4" fill={OUTLINE} />
      <line x1="33" y1="44" x2="33" y2="45.5" {...line} strokeWidth="1.3" />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 16 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={34} eyeDx={9} mouthY={45.5} />
      <PetBlush mood={mood} leftCx={19} rightCx={47} cy={44} rx={3.5} ry={2.5} />

      {/* Der Halm liegt auch vor dem Kopf, damit er nicht abgeschnitten wird */}
      {/* etwas größer als der Kopf, damit auch dessen Kontur überdeckt wird */}
      <clipPath id={headClip}><path d={HEAD} transform="translate(33 35.5) scale(1.06) translate(-33 -35.5)" /></clipPath>
      <g clipPath={`url(#${headClip})`}>{bamboo}</g>
    </PetSvg>
  );
}
