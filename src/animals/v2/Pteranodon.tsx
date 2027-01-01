/**
 * Pteranodon im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: ausgebreitete Flughäute, langer Kamm am Hinterkopf, spitzer
 * Schnabel.
 *
 * Schichten (hinten → vorne):
 *   Flügel → Körper → Füße → Kopf → Kamm → Schnabel → Gesicht → Schal
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Wangenrouge
 *   neutral  8–22 °C  runde Augen
 *   cold     0–8 °C  besorgte Augen, Schal, Schneeflocken, Zittern
 *   frozen    < 0 °C  X-Augen, Eiszapfen, Schal, starkes Zittern
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import { OUTLINE, eyesOpen } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
  PetFrozenEyes, 
} from '../../petParts';
import { isHatted } from '../../outfit';

const PTERANODON_FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#f0a35e',
  yellow: '#f59a45',
};

const PTERANODON_LIGHT: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#fbd9a8',
  yellow: '#ffd79a',
};

const PTERANODON_ACCENT: Record<Shade, string> = {
  blue:   '#7c9fe8',
  own:    '#d9543f',
  yellow: '#dc4a34',
};

export function PteranodonV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwindet der Kamm
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur    = PTERANODON_FUR[tint];
  const light  = PTERANODON_LIGHT[tint];
  const accent = PTERANODON_ACCENT[tint];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Flügel ── */}
      <path d="M25,46 C16,41 8,37 2,35 C4,45 4,54 2,63 C7,58 11,59 13,64 C16,59 20,60 23,65 L27,58 Z" fill={light} {...line} />
      <path d="M41,46 C50,41 58,37 64,35 C62,45 62,54 64,63 C59,58 55,59 53,64 C50,59 46,60 43,65 L39,58 Z" fill={light} {...line} />
      <path d="M25,46 C16,41 8,37 2,35 M41,46 C50,41 58,37 64,35" {...line} strokeWidth="3" />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M24,45 C19,54 20,69 27,73 L39,73 C46,69 47,54 42,45 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="7" ry="8" fill={light} />

      {/* ── Füße ── */}
      <ellipse cx="26.5" cy="74" rx="5.5" ry="3" fill={accent} {...line} />
      <ellipse cx="39.5" cy="74" rx="5.5" ry="3" fill={accent} {...line} />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={18} y={44} width={30} knotCx={44} knotCy={51} />

      {/* ── Kopf ── */}
      <circle cx="33" cy="32" r="16" fill={fur} {...line} />

      {/* ── Kamm: nach dem Kopf, damit er ohne Trennlinie aus ihm herauswächst; umrandet ist nur außen ── */}
      {!hatted && <>
        <path d="M37.33,16.60 C45.25,11.32 53.35,9.12 63.00,10.00 C56.34,15.00 53.14,20.68 48.22,27.07 L47.36,27.34 A15.1,15.1 0 0 0 37.08,17.46 Z" fill={accent} />
        <path d="M37.33,16.60 C45.25,11.32 53.35,9.12 63.00,10.00 C56.34,15.00 53.14,20.68 48.22,27.07" fill="none" {...line} />
      </>}

      <PetSnowflakes left={{ x: 5, y: 18 }} right={{ x: 60, y: 26 }} />
      <PetSun cx={9} cy={12} />

      {/* ── Schnabel ── */}
      <path d="M25,37 C27,33.5 39,33.5 41,37 C39,44 36,49 33,53 C30,49 27,44 25,37 Z" fill={accent} {...line} />

      {/* ── Augen ── */}
      {eyesOpen(mood) && blinking && (
        <>
          <line x1="22.5" y1="29" x2="27.5" y2="29" {...line} />
          <line x1="38.5" y1="29" x2="43.5" y2="29" {...line} />
        </>
      )}
      {((eyesOpen(mood) && !blinking)) && (
        <>
          <ellipse cx="25" cy="29" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="41" cy="29" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="25.6" cy="27.9" r="0.9" fill="white" />
          <circle cx="41.6" cy="27.9" r="0.9" fill="white" />
        </>
      )}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 22, t: 26, r: 28, b: 32 }}
        rightBox={{ l: 38, t: 26, r: 44, b: 32 }}
      />

      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={36} rx={3.5} ry={2.5} />

    </PetSvg>
  );
}
