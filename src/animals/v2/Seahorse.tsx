/**
 * Seepferdchen im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: Krönchen, Flossen am Kopf, geringelter Bauch, eingerollter Schwanz.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import { OUTLINE } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';
import { isHatted } from '../../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#fba94c',
  yellow: '#f89a32',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#ffe9bd',
  yellow: '#ffe2a8',
};

const FIN: Record<Shade, string> = {
  blue:   '#93b4f0',
  own:    '#f4777f',
  yellow: '#ee6470',
};

export function SeahorseV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwindet das Krönchen
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const fin = FIN[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Krönchen, Kopf- und Rückenflosse ── */}
      {!hatted && <path d="M25,16 C23,11 24,8 26,7 C28,8 29,10 30,11 C30,7 31,5 33,4 C35,5 36,7 36,11 C37,10 38,8 40,7 C42,8 43,11 41,16 Z" fill={fin} {...line} />}
      <path d="M19,26 C12,21 8,26 12,30 C8,33 11,40 20,37 Z M47,26 C54,21 58,26 54,30 C58,33 55,40 46,37 Z M43,46 C51,43 57,48 54,52 C58,56 53,63 44,59 Z" fill={fin} {...line} />

      {/* ── Kopf, Körper und Ringelschwanz in einem durchgehenden Umriss ── */}
      <path d="M33,12 C43,12 49,19 49,28 C49,35 45,39 41,42 C47,47 49,56 44,62 C41,65.5 39,66.5 38.5,70 C37.5,76.5 31.5,80.5 24.5,80 C17,79.5 12.5,74.5 13.5,69 C14.5,64 20,62.5 24,64.5 C27.5,66.5 27,71 23.5,71.5 C21.8,71.8 20.5,70.5 21,69 C19,69.5 18.5,72 20.5,74 C24,76.8 30.5,74.5 30.5,69 C30.5,65.5 28.5,64.5 25.5,62 C19.5,57 19.5,48 25,42 C21,39 17,35 17,28 C17,19 23,12 33,12 Z" fill={fur} {...line} />

      {/* ── Geringelter Bauch ── */}
      <path d="M33,43 C39,43 41,50 41,55 C41,61 37,64 33,64 C29,64 25,61 25,55 C25,50 27,43 33,43 Z" fill={light} />
      <path d="M27,49 C30,50.5 36,50.5 39,49 M25.5,54 C29,56 37,56 40.5,54 M27,59 C30,61 36,61 39,59" {...line} strokeWidth="0.9" opacity="0.45" />

      <PetSnowflakes left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun cx={63} cy={12} />

      <Face mood={mood} blinking={blinking} eyeY={24} eyeDx={8} mouthY={36} mouth={false} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={31.5} rx={3} ry={2.2} />
      <PetScarf x={18} y={40} width={30} knotCx={44} knotCy={47} />

      {/* ── Röhrenmaul, gleich dick bis auf das leicht geweitete Ende: am Ansatz offen, damit es aus dem Gesicht herauswächst ── */}
      <path d="M32.1,30.6 L13,35.6 Q11,36 8.8,35.5 C5.4,36.4 7.8,45.4 11.2,44.5 Q12.8,42.9 14.8,42.4 L33.9,37.4" fill={fur} {...line} />
      <ellipse cx="10" cy="40" rx="2.3" ry="4.6" fill={OUTLINE} {...line} strokeWidth="1" transform="rotate(-14.6 10 40)" />
    </PetSvg>
  );
}
