/**
 * Roter Panda im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: rostrotes Fell, helle Wangen und Brauenflecken, dunkle Beine, buschiger Ringelschwanz.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE, eyesOpen } from '../../shared';
import { Face, FrontLegs, line } from './shared';
import { isHatted } from '../../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#d0682f',
  yellow: '#c65a22',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fff1de',
  yellow: '#ffead0',
};

const DARK: Record<Shade, string> = {
  blue:   '#5b7fd0',
  own:    '#6e3218',
  yellow: '#642a12',
};

export function RedPandaV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const dark = DARK[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Buschiger, geringelter Schwanz ── */}
      <path d="M44,70 C56,71 60,62 58,50" {...line} strokeWidth="15" />
      <path d="M44,70 C56,71 60,62 58,50" stroke={fur} strokeWidth="12" strokeLinecap="round" />
      <path d="M44,70 C56,71 60,62 58,50" stroke={light} strokeWidth="12" strokeDasharray="4 8" strokeDashoffset="-10" opacity="0.8" />

      {/* ── Körper mit dunklem Bauch ── */}
      <path d="M22,48 C16,56 13,68 19,74 L47,74 C53,68 50,56 44,48 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="62" rx="9" ry="9" fill={dark} />

      {/* ── Hinterpfoten mit Sohlen ── */}
      {[17, 49].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70.5" rx="7" ry="6.5" fill={dark} {...line} />
          <ellipse cx={cx} cy="72" rx="3.6" ry="3" fill={light} />
          {[-3, 0, 3].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 66.3 : 67.2} r="1.1" fill={light} />
          ))}
        </g>
      ))}
      <FrontLegs fur={dark} top={61} />

      {/* ── Spitze Ohren mit hellem Inneren ── */}
      {!hatted && <>
        <path d="M15,33 C10,24 10,16 13,13 C19,13 26,18 29,22 Z M51,33 C56,24 56,16 53,13 C47,13 40,18 37,22 Z" fill={fur} {...line} />
        <path d="M15.5,26 C13.5,21 13.5,18 15,17 C18,17.5 21.5,20 23.5,22 Z M50.5,26 C52.5,21 52.5,18 51,17 C48,17.5 44.5,20 42.5,22 Z" fill={light} />
      </>}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={17} y={47.5} width={32} knotCx={46} knotCy={54.5} />

      {/* ── Breiter Kopf mit hellen Wangen, Brauenflecken und Tränenstreifen ── */}
      <path d="M33,19 C47,19 54,27 54,37 C54,47 44,53 33,53 C22,53 12,47 12,37 C12,27 19,19 33,19 Z" fill={fur} {...line} />
      <path d="M13.5,38 C18,37 22,41 24,46 C20,50 15,46 13.5,38 Z M52.5,38 C48,37 44,41 42,46 C46,50 51,46 52.5,38 Z" fill={light} />
      <ellipse cx="24" cy="26.5" rx="3.2" ry="2" fill={light} />
      <ellipse cx="42" cy="26.5" rx="3.2" ry="2" fill={light} />
      <path d="M24,37 C25,41 27,44 29,46 M42,37 C41,41 39,44 37,46" stroke={dark} strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="33" cy="44" rx="7.5" ry="5.8" fill={light} />
      <ellipse cx="33" cy="41.3" rx="2.8" ry="2" fill={OUTLINE} />
      {!(eyesOpen(mood) && blinking) && [24, 42].map((cx) => (
        <ellipse key={cx} cx={cx} cy="34" rx="3.3" ry="3.8" fill="white" />
      ))}

      <PetSnowflakes left={{ x: 4, y: 10 }} right={{ x: 61, y: 12 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={34} eyeDx={9} mouthY={45} />
      <PetBlush mood={mood} leftCx={18} rightCx={48} cy={42} rx={3.2} ry={2.4} />
    </PetSvg>
  );
}
