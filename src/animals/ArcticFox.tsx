/**
 * Polarfuchs im Retro-Stil
 *
 * Erkennungsmerkmale: weißes Winterfell, kleine runde Ohren, sehr buschiger Schwanz, pelzige Wangen.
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
  blue:   '#d3e3fa',
  own:    '#fbfcfd',
  yellow: '#fff6e8',
};

const SHADE: Record<Shade, string> = {
  blue:   '#a9c3ee',
  own:    '#d3dce6',
  yellow: '#eadbc6',
};

export function ArcticFox({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const fur = FUR[tint];
  const shade = SHADE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Sehr buschiger Schwanz ── */}
      <path d="M42,73 C54,80 68,72 68,59 C68,49 61,43 55,46 C58,49 58,52 55,54 C57,60 52,66 44,64 Z" fill={fur} {...line} />
      <path d="M55,46 C61,43 68,49 68,59 C65,56 63,58 61,55 C60,57 57,56 55,54 C58,52 58,49 55,46 Z" fill={shade} />

      {/* ── Kleine runde Ohren ── */}
      {!hatted && <>
        <path d="M18,27 C13,20 14,12 19,11 C24,12 28,16 29,20 Z M48,27 C53,20 52,12 47,11 C42,12 38,16 37,20 Z" fill={fur} {...line} />
        <path d="M19.5,23 C17,19 17.5,15.5 20,15 C22.5,16 24.5,18 25,20 Z M46.5,23 C49,19 48.5,15.5 46,15 C43.5,16 41.5,18 41,20 Z" fill={shade} />
      </>}

      {/* ── Körper ── */}
      <path d="M28,46 C20,48 17,56 17,64 C17,70 19,73 22,74 L44,74 C47,73 49,70 49,64 C49,56 46,48 38,46 Z" fill={fur} {...line} />

      {/* ── Hinterpfoten mit Sohlen und Vorderbeine ── */}
      {[{ cx: 17, dir: -1 }, { cx: 49, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="71.5" rx="7.4" ry="6.2" fill={fur} {...line} />
          <ellipse cx={cx + dir * 0.6} cy="73.4" rx="3.2" ry="2.6" fill={shade} />
          {[-3.4, 0, 3.4].map((dx) => (
            <circle key={dx} cx={cx + dir * 0.6 + dx} cy={dx === 0 ? 68.3 : 69.4} r="1.3" fill={shade} />
          ))}
        </g>
      ))}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},62 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},62`} fill={fur} {...line} />
          <path d={`M${x + 2.8},74.5 L${x + 2.8},76.5 M${x + 5.7},74.5 L${x + 5.7},76.5`} {...line} strokeWidth="0.9" />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={20} y={44.5} width={26} knotCx={43} knotCy={50.5} small />

      {/* ── Kopf mit pelzigen Wangen ── */}
      <path d="M33,17 C44,17 51,24 51,32 L56,37 L50,38 L53,43 L46,43 C43,47 38,48 33,48 C28,48 23,47 20,43 L13,43 L16,38 L10,37 L15,32 C15,24 22,17 33,17 Z" fill={fur} {...line} />
      <path d="M31,18 Q33,26 35,18 Z" fill={shade} />
      <ellipse cx="33" cy="35.5" rx="2.8" ry="2" fill={OUTLINE} />

      <PetSnowflakes left={{ x: 3, y: 18 }} right={{ x: 62, y: 20 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={29} eyeDx={8} mouthY={39.5} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
