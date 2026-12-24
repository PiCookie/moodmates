/**
 * Affe im Retro-Stil
 *
 * Erkennungsmerkmale: große runde Ohren, herzförmiges helles Gesicht, Haarschopf, geringelter Schwanz, Banane.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Look, string> = {
  frozen:  '#a3b6e0',
  cold:    '#96786a',
  neutral: '#99603c',
  warm:    '#a5633a',
};

const SKIN: Record<Look, string> = {
  frozen:  '#dce8fb',
  cold:    '#e8d2c2',
  neutral: '#f6d3ac',
  warm:    '#f7ca9c',
};

const BANANA: Record<Look, string> = {
  frozen:  '#cfe0f7',
  cold:    '#e6d488',
  neutral: '#ffd83d',
  warm:    '#ffcf24',
};

export function Monkey({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const skin = SKIN[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Geringelter Schwanz ── */}
      <path d="M44,70 C57,75 64,66 61,58 C58,51 50,54 52,60 C53,63 57,63 57,60" {...line} strokeWidth="6.4" />
      <path d="M44,70 C57,75 64,66 61,58 C58,51 50,54 52,60 C53,63 57,63 57,60" stroke={fur} strokeWidth="3.6" strokeLinecap="round" fill="none" />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M22,48 C16,56 14,68 20,74 L46,74 C52,68 50,56 44,48 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="62" rx="8.5" ry="10" fill={skin} />

      {/* ── Füße ── */}
      {[21, 45].map((cx) => (
        <ellipse key={cx} cx={cx} cy="74" rx="7.5" ry="4.2" fill={skin} {...line} />
      ))}

      {/* ── Arme, eine Hand hält die Banane ── */}
      <ellipse cx="23" cy="59" rx="4" ry="8.5" fill={fur} {...line} transform="rotate(-24 23 59)" />
      <ellipse cx="43" cy="59" rx="4" ry="8.5" fill={fur} {...line} transform="rotate(24 43 59)" />
      <circle cx="27" cy="66" r="3.5" fill={skin} {...line} />
      <path d="M45,52 C46,64 37,72 23,68.5 C31,66.5 37,61 39,51 Z" fill={BANANA[mood]} {...line} strokeWidth="1.3" />
      <path d="M39,51 L41,48.5 L44,49.5 L45,52" fill="#8a5a32" {...line} strokeWidth="1" />
      <circle cx="39.5" cy="63" r="3.5" fill={skin} {...line} />

      {/* ── Große Ohren ── */}
      {[13.5, 52.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="31" r="8" fill={fur} {...line} />
          <circle cx={cx} cy="31" r="4.6" fill={skin} />
        </g>
      ))}

      {/* ── Kopf mit Haarschopf und herzförmigem Gesicht ── */}
      <path d="M29,14 C29,9 32,7 36,6 C35,9 36,10 39,10 C38,12 37,13 37,15 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="31" rx="18" ry="17.5" fill={fur} {...line} />
      <path d="M33,23 C36,18 46,19 46,29 C46,33 45,34 45,37 C45,45 39,47 33,47 C27,47 21,45 21,37 C21,34 20,33 20,29 C20,19 30,18 33,23 Z" fill={skin} />
      {[31.5, 34.5].map((cx) => (
        <circle key={cx} cx={cx} cy="36" r="0.9" fill={OUTLINE} />
      ))}

      <PetSnowflakes mood={mood} left={{ x: 4, y: 12 }} right={{ x: 61, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={5} y={18} />

      <Face mood={mood} blinking={blinking} eyeY={29.5} eyeDx={6.8} mouthY={40} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={36} rx={2.8} ry={2.1} />
      <PetScarf mood={mood} x={18} y={45.5} width={30} knotCx={45} knotCy={51.5} small />
    </PetSvg>
  );
}
