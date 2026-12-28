/**
 * Piranha im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: runder Fisch mit rotem Bauch, Flossen und breitem Maul voller spitzer Zähnchen.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import { eyesOpen } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, IVORY, line } from './shared';
import { isHatted } from '../../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#7f93ad',
  yellow: '#6f84a0',
};

const BELLY: Record<Shade, string> = {
  blue:   '#e9d5e6',
  own:    '#ee6a57',
  yellow: '#e85540',
};

const FIN: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#5d7290',
  yellow: '#52677f',
};

export function PiranhaV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwindet die Rückenflosse
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const belly = BELLY[tint];
  const fin = FIN[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanz-, Rücken- und Seitenflossen ── */}
      <path d="M27,66 C23,70 20,73 19,77 C25,77 30,75 33,72 C36,75 41,77 47,77 C46,73 43,70 39,66 Z" fill={fin} {...line} />
      {!hatted && <path d="M23,21 C25,14 30,9 38,6 C37,11 40,16 45,21 Z" fill={fin} {...line} />}
      <path d="M13,42 C6,38 2,40 2,42 C4,46 3,50 2,54 C7,55 11,53 14,50 Z M53,42 C60,38 64,40 64,42 C62,46 63,50 64,54 C59,55 55,53 52,50 Z" fill={fin} {...line} />

      {/* ── Runder Körper mit rotem Bauch ── */}
      <path d="M33,16 C48,16 56,29 56,44 C56,59 46,69 33,69 C20,69 10,59 10,44 C10,29 18,16 33,16 Z" fill={fur} {...line} />
      <path d="M11.5,50 C14,62 23,68.3 33,68.3 C43,68.3 52,62 54.5,50 C46,57 20,57 11.5,50 Z" fill={belly} />

      {/* ── Schuppen ── */}
      <path d="M45,21 Q48,23 47.5,26 M50,27 Q53,29 52.5,32 M21,21 Q18,23 18.5,26 M16,27 Q13,29 13.5,32" {...line} strokeWidth="0.9" opacity="0.4" />

      {/* ── Breites Maul mit spitzen Zähnchen ── */}
      {mood === 'neutral' && (
        <>
          <path d="M20,45 C27,48 39,48 46,45 C45,55 40,59 33,59 C26,59 21,55 20,45 Z" fill="#7f1d1d" {...line} />
          <ellipse cx="33" cy="55.5" rx="6" ry="2.6" fill="#f87171" />
          <path d="M22.5,46.2 L24.5,50.5 L27,48.2 L29.5,52 L32,48.6 L34,48.6 L36.5,52 L39,48.2 L41.5,50.5 L43.5,46.2 C37,47.9 29,47.9 22.5,46.2 Z" fill={IVORY} {...line} strokeWidth="1" />
          <path d="M24,54.5 L26.5,52 L28.5,57 M37.5,57 L39.5,52 L42,54.5" fill={IVORY} {...line} strokeWidth="1" />
          {/* Lippen noch einmal über den Zähnen, damit sie den Rand nicht verdecken */}
          <path d="M20,45 C27,48 39,48 46,45 C45,55 40,59 33,59 C26,59 21,55 20,45 Z" {...line} />
        </>
      )}

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 61, y: 20 }} />
      <PetSun />

      {/* ── Große Augäpfel; Pupillen, Brauen und Brille kommen aus Face ── */}
      {!(eyesOpen(mood) && blinking) && [23, 43].map((cx) => (
        <ellipse key={cx} cx={cx} cy="34" rx="5.8" ry="6.2" fill="white" {...line} />
      ))}

      <Face mood={mood} blinking={blinking} eyeY={34} eyeDx={10} mouthY={50} mouth={mood === 'cold' || mood === 'frozen'} />
      <PetBlush mood={mood} leftCx={17} rightCx={49} cy={43} rx={3.5} ry={2.5} />
      <PetScarf x={15} y={57} width={36} knotCx={50} knotCy={63} />
    </PetSvg>
  );
}
