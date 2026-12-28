/**
 * Esel im Retro-Stil
 *
 * Erkennungsmerkmale: graues Fell, sehr lange Ohren, große helle Schnauze, kurze Stehmähne, Schwanzquaste.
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
  blue:   '#b4c6ea',
  own:    '#a9a3a0',
  yellow: '#b5a596',
};

const DARK: Record<Shade, string> = {
  blue:   '#5d74a8',
  own:    '#554a48',
  yellow: '#5f4a40',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#f2ebe2',
  yellow: '#faeddc',
};

export function Donkey({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const dark = DARK[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanz mit Quaste ── */}
      <path d="M45,62 C54,56 60,56 60,61" {...line} />
      <path d="M60,58 C65,61 64,68 60,69 C56,67 56,61 60,58 Z" fill={dark} {...line} strokeWidth="1.2" />

      {/* ── Sehr lange Ohren ── */}
      {!hatted && [{ cx: 18, a: -28 }, { cx: 48, a: 28 }].map(({ cx, a }) => (
        <g key={cx} transform={`rotate(${a} ${cx} 14)`}>
          <ellipse cx={cx} cy="14" rx="5.8" ry="15" fill={fur} {...line} />
          <ellipse cx={cx} cy="14" rx="2.8" ry="10.5" fill={dark} opacity="0.75" />
        </g>
      ))}

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M22,48 C15,56 13,68 19,74 L47,74 C53,68 51,56 44,48 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="9" ry="9" fill={light} />

      {/* ── Hinterhufe ── */}
      {[{ cx: 16.5, dir: -1 }, { cx: 49.5, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="7" ry="5.2" fill={fur} {...line} />
          <ellipse cx={cx + dir * 2.4} cy="73" rx="3.6" ry="3.4" fill={dark} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Vorderbeine mit Hufen ── */}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},60 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},60`} fill={fur} {...line} />
          <path d={`M${x},71.5 L${x + 8.5},71.5 L${x + 8.5},73.5 C${x + 8},77.5 ${x + 0.5},77.5 ${x},73.5 Z`} fill={dark} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Stehmähne ── */}
      <path d="M26,20 L27,12 L30,16 L33,9 L36,16 L39,12 L40,20 Z" fill={dark} {...line} />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={17} y={48.5} width={32} knotCx={46} knotCy={54.5} />

      {/* ── Kopf mit großer heller Schnauze ── */}
      <path d="M33,16 C43,16 49,23 49,32 C49,39 46,41 46,45 C46,52 40,55 33,55 C26,55 20,52 20,45 C20,41 17,39 17,32 C17,23 23,16 33,16 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="46" rx="13" ry="8.6" fill={light} {...line} strokeWidth="1.1" />
      {[28.5, 37.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="41" rx="1.3" ry="1.7" fill={OUTLINE} opacity="0.75" />
      ))}

      <PetSnowflakes left={{ x: 3, y: 30 }} right={{ x: 62, y: 32 }} />
      <PetSun cy={32} />

      <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={8} mouthY={45} />
      <PetBlush mood={mood} leftCx={20.5} rightCx={45.5} cy={37.5} rx={2.6} ry={2} />
    </PetSvg>
  );
}
