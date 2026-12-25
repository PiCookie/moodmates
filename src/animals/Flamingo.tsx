/**
 * Flamingo im Retro-Stil
 *
 * Erkennungsmerkmale: rosa Gefieder, langer geschwungener Hals, gebogener Schnabel mit dunkler Spitze,
 * steht auf einem Bein.
 */

import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const PINK: Record<Shade, string> = {
  blue:   '#c3cdf2',
  own:    '#fa8fab',
  yellow: '#ff7f9c',
};

const WING: Record<Shade, string> = {
  blue:   '#a3b6e0',
  own:    '#f06c92',
  yellow: '#f65c84',
};

const BEAK: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#fbe3d6',
  yellow: '#ffe0cc',
};

// Der Hals setzt vorne am Körper an, vor dem Flügel.
const NECK = 'M28,59 C23,50 41,48 41,40 C41,33 31,33 31,26';
const BODY = 'M22,59 C22,51 34,49 47,53 C53,55 59,55 63,52 C60,58 61,60 64,62 C57,62 54,68 45,69 C32,71 22,68 22,59 Z';

export function Flamingo({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const pink = PINK[tint];
  const wing = WING[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Dünne Beine: eins steht, eins ist angewinkelt ── */}
      {['M33,64 L33,83 M33,83 L27,84 M33,83 L39,84', 'M41,64 L47,73 L37,74'].map((d) => (
        <g key={d}>
          <path d={d} {...line} strokeWidth="3.8" />
          <path d={d} stroke={wing} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      ))}

      {/* ── Hals und Körper: erst die Umrisse, dann die Füllungen, damit am Ansatz keine Linie bleibt ── */}
      <path d={NECK} {...line} strokeWidth="8.8" />
      <path d={BODY} {...line} strokeWidth="3" />
      <path d={BODY} fill={pink} />
      <path d={NECK} stroke={pink} strokeWidth="5.8" strokeLinecap="round" fill="none" />

      {/* ── Flügel hinten am Körper ── */}
      <path d="M35,60 C41,55 49,57 57,61 C51,62 50,65 45,66 C40,67 35,65 35,60 Z" fill={wing} {...line} strokeWidth="1.2" />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={29} y={39} width={20} knotCx={47} knotCy={45} small />

      {/* ── Kopf ── */}
      <ellipse cx="30" cy="20" rx="14" ry="13.5" fill={pink} {...line} />

      {/* ── Gebogener Schnabel mit dunkler Spitze ── */}
      <path d="M24,24.5 C28,22 36,23 37,28 C38,33 36,37 32,38 C32,33 30,30 25,30 C23,28 23,26 24,24.5 Z" fill={BEAK[tint]} {...line} strokeWidth="1.3" />
      <path d="M36.8,31 C37,34.5 35,37 32,38 C32,35.5 31.5,33.5 30.5,32 C33,33 35.5,32.5 36.8,31 Z" fill={OUTLINE} />

      <PetSnowflakes left={{ x: 3, y: 36 }} right={{ x: 60, y: 14 }} />
      <PetSun />

      {/* Das Gesicht sitzt über dem Schnabel, also um 3 nach links */}
      <g transform="translate(-3 0)">
        <Face mood={mood} blinking={blinking} eyeY={18} eyeDx={6.5} mouthY={28} mouth={false} />
      </g>
      <PetBlush mood={mood} leftCx={20} rightCx={40} cy={24} rx={2.6} ry={2} />
    </PetSvg>
  );
}
