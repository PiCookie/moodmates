/**
 * Pinguin im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: dunkler Frack, weißes herzförmiges Gesicht und Bauch, oranger Schnabel und Watschelfüße.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';
import { isHatted } from '../../outfit';

const WHITE = '#fbf7ef';
const BEAK = '#f68b2c';

const FUR: Record<Shade, string> = {
  blue:   '#8fb0e8',
  own:    '#34486b',
  yellow: '#3d4a68',
};

export function PenguinV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwindet der Federschopf, sonst ragt er oben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Flossen (hinter dem Körper) ── */}
      <path d="M16,44 C9,48 3,57 3,66 C8,69 14,64 18,57 Z M50,44 C57,48 63,57 63,66 C58,69 52,64 48,57 Z" fill={fur} {...line} />

      {/* ── Kopf und Körper in einem Umriss ── */}
      <path d="M33,12 C46,12 52,22 52,33 C52,42 55,48 55,59 C55,70 46,75 33,75 C20,75 11,70 11,59 C11,48 14,42 14,33 C14,22 20,12 33,12 Z" fill={fur} {...line} />

      {/* ── Federschopf ── */}
      {!hatted && <path d="M29,12.5 C28,8 30,6 32,5 C31.5,7 32,8.5 33.5,9 C34,6 37,5 39,6 C36.5,7.5 36,10 37,12.5" fill={fur} {...line} />}

      {/* ── Weißes Gesicht und Bauch ── */}
      <path d="M33,25 C36,20 47,21 48,32 C48,41 42,46 33,46 C24,46 18,41 18,32 C19,21 30,20 33,25 Z" fill={WHITE} />
      <path d="M33,49 C43,49 48,56 48,63 C48,70 42,73 33,73 C24,73 18,70 18,63 C18,56 23,49 33,49 Z" fill={WHITE} />

      {/* ── Watschelfüße ── */}
      <path d="M22,70 C16,70 12,74 13,78 C16,79 17,77 18.5,77.5 C20,79.5 23,79.5 24.5,77.5 C26,78 28,79 30,77 C30,73 27,70 22,70 Z M44,70 C50,70 54,74 53,78 C50,79 49,77 47.5,77.5 C46,79.5 43,79.5 41.5,77.5 C40,78 38,79 36,77 C36,73 39,70 44,70 Z" fill={BEAK} {...line} />

      {/* ── Schnabel ── */}
      {mood === 'neutral' && (
        <path d="M29,40.5 C30,46 36,46 37,40.5 Z" fill="#d95f1e" {...line} strokeWidth="1.1" />
      )}
      <path d="M27,38 C29,35 37,35 39,38 C37,41 35,42 33,42.5 C31,42 29,41 27,38 Z" fill={BEAK} {...line} strokeWidth="1.2" />

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 61, y: 20 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={8} mouthY={42} mouth={false} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={39} rx={3.2} ry={2.3} />
      <PetScarf x={8} y={46} width={50} knotCx={55} knotCy={53} />
    </PetSvg>
  );
}
