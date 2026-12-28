/**
 * Hase im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: lange aufrechte Ohren, Zähnchen, große Hinterpfoten, Puschelschwanz.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { PINK } from '../../shared';
import { Face, line } from './shared';
import { isHatted } from '../../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#ede0cf',
  yellow: '#f8e8c0',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fffaf3',
  yellow: '#fff9e6',
};

export function RabbitV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie oben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Ohren ── */}
      {!hatted && <>
        <path d="M24,30 C18,22 16,8 20,3 C25,0 30,10 31,28 Z M42,30 C48,22 50,8 46,3 C41,0 36,10 35,28 Z" fill={fur} {...line} />
        <path d="M24.5,24 C21,18 20,9 22,6.5 C25,6 27.5,14 28,24 Z M41.5,24 C45,18 46,9 44,6.5 C41,6 38.5,14 38,24 Z" fill={PINK} />
      </>}

      {/* ── Puschelschwanz ── */}
      <circle cx="51" cy="63" r="6" fill="white" {...line} />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M23,49 C17,56 15,68 20,74 L46,74 C51,68 49,56 43,49 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="64" rx="8.5" ry="8.5" fill={light} />

      {/* ── Große Hinterpfoten mit Sohlen ── */}
      {[17, 49].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70.5" rx="7" ry="6.5" fill={fur} {...line} />
          <ellipse cx={cx} cy="72" rx="3.6" ry="3" fill={PINK} />
          {[-3, 0, 3].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 66.3 : 67.2} r="1.1" fill={PINK} />
          ))}
        </g>
      ))}

      {/* ── Pfötchen vor der Brust ── */}
      <ellipse cx="27" cy="59" rx="4" ry="6" fill={fur} {...line} transform="rotate(-25 27 59)" />
      <ellipse cx="39" cy="59" rx="4" ry="6" fill={fur} {...line} transform="rotate(25 39 59)" />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={18} y={48.5} width={30} knotCx={44} knotCy={55.5} />

      {/* ── Kopf mit Schnäuzchen und Zähnen ── */}
      <path d="M33,23 C44,23 50,30 50,39 C50,49 43,54 33,54 C23,54 16,49 16,39 C16,30 22,23 33,23 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="46.5" rx="8.5" ry="5.5" fill={light} />
      <path d="M30.8,43 Q33,42 35.2,43 Q34.4,45.4 33,45.6 Q31.6,45.4 30.8,43 Z" fill={PINK} {...line} strokeWidth="1" />
      {mood === 'neutral' && (
        <path d="M31,49 L31,52.5 Q33,53.5 35,52.5 L35,49 M33,49.5 L33,53" fill="white" {...line} strokeWidth="1" />
      )}

      <PetSnowflakes left={{ x: 4, y: 22 }} right={{ x: 61, y: 24 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={37} eyeDx={8} mouthY={47.5} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={44} rx={3.5} ry={2.5} />
    </PetSvg>
  );
}
