/**
 * Capybara im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: sitzt aufrecht, Kopf und Körper aus einem Stück, große dunkle
 * Schnauzenpartie, kleine runde Ohren, weit außen liegende Augen, dunkle Pfoten.
 *
 * Schichten (hinten → vorne):
 *   Ohren → Körper → Schnauze → Gesicht → Pfoten → Schal
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Wangenrouge
 *   neutral  8–22 °C  runde Augen, kleines Lächeln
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

const CAPY_BODY: Record<Shade, string> = {
  blue:   '#ccd8e8',
  own:    '#d39257',
  yellow: '#e0a04e',
};

// Schnauzenpartie und Pfoten
const CAPY_DARK: Record<Shade, string> = {
  blue:   '#8a9ac0',
  own:    '#8b5533',
  yellow: '#955629',
};

export function CapybaraV2({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const body = CAPY_BODY[tint];
  const dark = CAPY_DARK[tint];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Ohren (hinter dem Kopf) ── */}
      {!hatted && <>
        <ellipse cx="20" cy="25" rx="4.5" ry="5.5" fill={body} {...line} transform="rotate(-30 20 25)" />
        <ellipse cx="46" cy="25" rx="4.5" ry="5.5" fill={body} {...line} transform="rotate(30 46 25)" />
        <path d="M18.5,22.5 Q21,23 21.5,25.5" {...line} strokeWidth="1.2" />
        <path d="M47.5,22.5 Q45,23 44.5,25.5" {...line} strokeWidth="1.2" />
      </>}

      {/* ── Kopf und Körper in einem Umriss ── */}
      <path
        d="M33,23 C42,23 47,25 48,30 C50,36 52,39 52,45 C52,49 50,51 49,53 C52,58 54,64 53,69 C52,73 49,74 46,74 L20,74 C17,74 14,73 13,69 C12,64 14,58 17,53 C16,51 14,49 14,45 C14,39 16,36 18,30 C19,25 24,23 33,23 Z"
        fill={body}
        {...line}
      />

      <PetSnowflakes left={{ x: 5, y: 20 }} right={{ x: 61, y: 24 }} />
      <PetSun />

      {/* ── Schnauzenpartie ── */}
      <path d="M33,32 C40,32 42,36 43,43 C44,49 40,51.5 33,51.5 C26,51.5 22,49 23,43 C24,36 26,32 33,32 Z" fill={dark} />
      <path d="M28,39 Q29.5,36.5 31,39" {...line} strokeWidth="1.3" />
      <path d="M35,39 Q36.5,36.5 38,39" {...line} strokeWidth="1.3" />

      {/* ── Mund ── */}
      <line x1="33" y1="41" x2="33" y2="45" {...line} strokeWidth="1.3" />
      {mood === 'neutral' && (
        <path d="M27.5,44.5 Q30,47.5 33,45 Q36,47.5 38.5,44.5" {...line} strokeWidth="1.3" />
      )}
      {mood === 'neutral' && warm && <ellipse cx="33" cy="48" rx="2.5" ry="1.8" fill="#f87171" />}
      {mood === 'frozen' && (
        <path d="M27,46.5 Q28.5,44.5 30,46.5 Q31.5,48.5 33,46.5 Q34.5,44.5 36,46.5 Q37.5,48.5 39,46.5" {...line} strokeWidth="1.3" />
      )}

      {/* ── Augen ── */}
      {eyesOpen(mood) && blinking && (
        <>
          <line x1="18.5" y1="35" x2="23.5" y2="35" {...line} />
          <line x1="42.5" y1="35" x2="47.5" y2="35" {...line} />
        </>
      )}
      {((eyesOpen(mood) && !blinking)) && (
        <>
          <ellipse cx="21" cy="35" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="45" cy="35" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="21.6" cy="33.8" r="0.9" fill="white" />
          <circle cx="45.6" cy="33.8" r="0.9" fill="white" />
        </>
      )}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 18, t: 32, r: 24, b: 38 }}
        rightBox={{ l: 42, t: 32, r: 48, b: 38 }}
      />

      <PetBlush mood={mood} leftCx={18.5} rightCx={47.5} cy={43} rx={3.5} ry={2.5} />

      {/* ── Hinterpfoten (seitlich) ── */}
      <ellipse cx="17" cy="73" rx="5.5" ry="3" fill={dark} {...line} />
      <ellipse cx="49" cy="73" rx="5.5" ry="3" fill={dark} {...line} />

      {/* ── Vorderbeine mit dunklen Pfoten ── */}
      <path d="M21.5,60 C23,65 23.5,69 23.5,72 C23,77 31,77.5 31,73 L31,63" fill={body} {...line} />
      <path d="M44.5,60 C43,65 42.5,69 42.5,72 C43,77 35,77.5 35,73 L35,63" fill={body} {...line} />
      <path d="M23.5,70 Q27,69 31,70 L31,73 C31,77.5 23,77 23.5,72 Z" fill={dark} {...line} />
      <path d="M42.5,70 Q39,69 35,70 L35,73 C35,77.5 43,77 42.5,72 Z" fill={dark} {...line} />
      {[26, 28.5, 37.5, 40].map((x) => (
        <line key={x} x1={x} y1="74" x2={x} y2="75.8" {...line} strokeWidth="1" />
      ))}

      {/* Schal zuletzt, damit die Beinlinien nicht darüber laufen */}
      <PetScarf x={15} y={51} width={36} knotCx={47} knotCy={58} small />
    </PetSvg>
  );
}
