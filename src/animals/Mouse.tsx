/**
 * Maus im Retro-Stil
 *
 * Erkennungsmerkmale: sehr große runde Ohren, rosa Nase, Schnurrhaare, langer dünner Schwanz.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../shared';
import { WearContext } from '../wear';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const FUR: Record<Shade, string> = {
  blue:   '#b4c6ea',
  own:    '#bcb3b0',
  yellow: '#cbb8a8',
};

const PINK: Record<Shade, string> = {
  blue:   '#cbd6f4',
  own:    '#f5b3bd',
  yellow: '#f8a8ac',
};

export function Mouse({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const pink = PINK[tint];
  // Unter der Kochmütze würden von den großen Ohren nur Reste hervorschauen
  const chefHat = useContext(WearContext).outfit?.head === 'chef-hat';

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Langer dünner Schwanz ── */}
      <path d="M44,71 C55,76 66,70 63,61 C61,55 54,57 57,52" {...line} strokeWidth="4.4" />
      <path d="M44,71 C55,76 66,70 63,61 C61,55 54,57 57,52" stroke={pink} strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* ── Sehr große Ohren ── */}
      {!chefHat && [15, 51].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="20" r="11.5" fill={fur} {...line} />
          <circle cx={cx} cy="20" r="7" fill={pink} />
        </g>
      ))}

      {/* ── Körper mit Bauch ── */}
      <path d="M28,46 C20,48 17,56 17,64 C17,70 19,73 22,74 L44,74 C47,73 49,70 49,64 C49,56 46,48 38,46 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="8.5" ry="9.5" fill="white" opacity="0.6" />

      {/* ── Hinterpfoten und Händchen ── */}
      {[21, 45].map((cx) => (
        <ellipse key={cx} cx={cx} cy="74" rx="7.5" ry="4.2" fill={pink} {...line} />
      ))}
      {[{ x: 23.5, a: -38, hand: 29.5 }, { x: 42.5, a: 38, hand: 36.5 }].map(({ x, a, hand }) => (
        <g key={x}>
          <ellipse cx={x} cy="56.5" rx="3.6" ry="7.5" fill={fur} {...line} transform={`rotate(${a} ${x} 56.5)`} />
          <circle cx={hand} cy="62.5" r="3.2" fill={pink} {...line} />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={20} y={45} width={26} knotCx={43} knotCy={51} small />

      {/* ── Kopf ── */}
      <path d="M33,18 C43,18 49,26 49,34 C49,43 41,49 33,49 C25,49 17,43 17,34 C17,26 23,18 33,18 Z" fill={fur} {...line} />
      <path d="M31,19 C31,15 33,13 36,13 C35,15 35,16 38,16 Z" fill={fur} {...line} />

      {/* ── Nase und Schnurrhaare ── */}
      <ellipse cx="33" cy="36" rx="2.6" ry="2" fill={pink} {...line} strokeWidth="1.1" />
      <path d="M24,37 L10,34.5 M24,40 L11,42 M42,37 L56,34.5 M42,40 L55,42" {...line} strokeWidth="0.8" opacity="0.6" />

      <PetSnowflakes left={{ x: 3, y: 40 }} right={{ x: 62, y: 44 }} />
      <PetSun cy={6} />

      <Face mood={mood} blinking={blinking} eyeY={29.5} eyeDx={7.5} mouthY={40} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
