/**
 * Wolf im Retro-Stil
 *
 * Erkennungsmerkmale: große spitze Ohren, buschige Wangen, helle Schnauze und Brust, buschiger Schwanz.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

const FUR: Record<Shade, string> = {
  blue:   '#a3b6e0',
  own:    '#7d8699',
  yellow: '#8b8791',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#eef0f3',
  yellow: '#f8efe4',
};

export function Wolf({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Buschiger Schwanz ── */}
      <path d="M43,72 C56,76 67,66 64,48 C60,52 56,52 55,57 C54,63 49,65 43,64 Z" fill={fur} {...line} />
      <path d="M64,48 C60,52 56,52 55,57 C58,56 60,59 62,57 C63,60 64,60 65,61 C66,57 65.5,52 64,48 Z" fill={light} {...line} strokeWidth="1.1" />

      {/* ── Große spitze Ohren ── */}
      {!hatted && <>
        <path d="M17,29 C13,18 13,8 16,4 C22,7 28,13 30,19 Z M49,29 C53,18 53,8 50,4 C44,7 38,13 36,19 Z" fill={fur} {...line} />
        <path d="M19,23 C17,17 16.5,12 17.5,9 C21,11 24,15 26,19 Z M47,23 C49,17 49.5,12 48.5,9 C45,11 42,15 40,19 Z" fill={light} />
      </>}

      {/* ── Körper mit heller Brust ── */}
      <path d="M28,46 C20,48 17,56 17,64 C17,70 19,73 22,74 L44,74 C47,73 49,70 49,64 C49,56 46,48 38,46 Z" fill={fur} {...line} />
      <path d="M25,48 L27,57 L29,55 L31,64 L33,60 L35,64 L37,55 L39,57 L41,48 Z" fill={light} />

      {/* ── Hinterpfoten und Vorderbeine ── */}
      {[{ cx: 17, dir: -1 }, { cx: 49, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="71.5" rx="7.4" ry="6.2" fill={fur} {...line} />
          {/* Sohle: Ballen und drei Zehen */}
          <ellipse cx={cx + dir * 0.6} cy="73.4" rx="3.2" ry="2.6" fill={light} />
          {[-3.4, 0, 3.4].map((dx) => (
            <circle key={dx} cx={cx + dir * 0.6 + dx} cy={dx === 0 ? 68.3 : 69.4} r="1.3" fill={light} />
          ))}
        </g>
      ))}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},64 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},64`} fill={fur} {...line} />
          <path d={`M${x + 2.8},74.5 L${x + 2.8},76.5 M${x + 5.7},74.5 L${x + 5.7},76.5`} {...line} strokeWidth="0.9" />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={20} y={45.5} width={26} knotCx={43} knotCy={51.5} small />

      {/* ── Kopf mit buschigen Wangen und heller Schnauze ── */}
      <path d="M33,16 C44,16 50,23 50,31 L57,39 L49,40 L52,45 C46,45 41,49 33,49 C25,49 20,45 14,45 L17,40 L9,39 L16,31 C16,23 22,16 33,16 Z" fill={fur} {...line} />
      <path d="M33,29 C36,33 46,35 49,39 C45,45 40,47 33,47 C26,47 21,45 17,39 C20,35 30,33 33,29 Z" fill={light} />
      <ellipse cx="33" cy="35.5" rx="3" ry="2.2" fill={OUTLINE} />

      <PetSnowflakes left={{ x: 3, y: 18 }} right={{ x: 62, y: 20 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={28.5} eyeDx={8} mouthY={40} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
