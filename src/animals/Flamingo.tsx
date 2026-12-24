/**
 * Flamingo im Retro-Stil
 *
 * Erkennungsmerkmale: rosa Gefieder, langer geschwungener Hals, gebogener Schnabel mit dunkler Spitze,
 * steht auf einem Bein.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const PINK: Record<Look, string> = {
  frozen:  '#c3cdf2',
  cold:    '#e3a9bd',
  neutral: '#fa8fab',
  warm:    '#ff7f9c',
};

const WING: Record<Look, string> = {
  frozen:  '#a3b6e0',
  cold:    '#cf8ca5',
  neutral: '#f06c92',
  warm:    '#f65c84',
};

const BEAK: Record<Look, string> = {
  frozen:  '#eef5ff',
  cold:    '#ecdcd4',
  neutral: '#fbe3d6',
  warm:    '#ffe0cc',
};

// Der Hals setzt vorne am Körper an, vor dem Flügel.
const NECK = 'M28,59 C23,50 41,48 41,40 C41,33 31,33 31,26';
const BODY = 'M22,59 C22,51 34,49 47,53 C53,55 59,55 63,52 C60,58 61,60 64,62 C57,62 54,68 45,69 C32,71 22,68 22,59 Z';

export function Flamingo({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const pink = PINK[mood];
  const wing = WING[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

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

      {/* ── Kopf ── */}
      <ellipse cx="30" cy="20" rx="14" ry="13.5" fill={pink} {...line} />

      {/* ── Gebogener Schnabel mit dunkler Spitze ── */}
      <path d="M24,24.5 C28,22 36,23 37,28 C38,33 36,37 32,38 C32,33 30,30 25,30 C23,28 23,26 24,24.5 Z" fill={BEAK[mood]} {...line} strokeWidth="1.3" />
      <path d="M36.8,31 C37,34.5 35,37 32,38 C32,35.5 31.5,33.5 30.5,32 C33,33 35.5,32.5 36.8,31 Z" fill={OUTLINE} />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 36 }} right={{ x: 60, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={6} y={24} />

      {/* Das Gesicht sitzt über dem Schnabel, also um 3 nach links */}
      <g transform="translate(-3 0)">
        <Face mood={mood} blinking={blinking} eyeY={18} eyeDx={6.5} mouthY={28} mouth={false} />
      </g>
      <PetBlush mood={mood} leftCx={20} rightCx={40} cy={24} rx={2.6} ry={2} />
      <PetScarf mood={mood} x={29} y={39} width={20} knotCx={47} knotCy={45} small />
    </PetSvg>
  );
}
