/**
 * Engel im Retro-Stil
 *
 * Erkennungsmerkmale: Heiligenschein, hellblaue Flügel, langes Haar, helles Gewand.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';
import { OUTLINE } from '../shared';

const SKIN: Record<Shade, string> = { own: '#f6d0b1', blue: '#d3e0f7', yellow: '#f4c29a' };
const HAIR: Record<Shade, string> = { own: '#f4c56a', blue: '#9fb4ea', yellow: '#e3a321' };
const ROBE: Record<Shade, string> = { own: '#fff7ed', blue: '#e8f0ff', yellow: '#fef3c7' };
const WING: Record<Shade, string> = { own: '#dbeafe', blue: '#c7d9fb', yellow: '#fdf0c4' };

export function Angel({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze, Hut und Krone ist für den Heiligenschein kein Platz
  const headwear = useContext(WearContext).outfit?.head;
  const covered = isHatted(headwear) || headwear === 'crown';
  const skin = SKIN[tint];
  const hair = HAIR[tint];
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      {[-1, 1].map((s) => (
        <path key={s} d={`M${33 + s * 8},50 C${33 + s * 24},32 ${33 + s * 34},44 ${33 + s * 28},52 C${33 + s * 32},56 ${33 + s * 28},62 ${33 + s * 23},60 C${33 + s * 23},66 ${33 + s * 15},66 ${33 + s * 8},60 Z`} fill={WING[tint]} {...line} />
      ))}
      {[27, 39].map((cx) => <ellipse key={cx} cx={cx} cy="80" rx="5" ry="3.5" fill={skin} {...line} />)}
      <path d="M33,44 C40,44 43,52 45,62 L51,76 Q33,84 15,76 L21,62 C23,52 26,44 33,44 Z" fill={ROBE[tint]} {...line} />
      <path d="M17,74 Q33,81 49,74" stroke="#f4c542" strokeWidth="2" strokeLinecap="round" />
      <path d="M24,52 Q28,62 33,61 M42,52 Q38,62 33,61" {...line} />
      <circle cx="33" cy="61" r="3.4" fill={skin} {...line} />

      <PetScarf x={22} y={44} width={22} knotCx={39} knotCy={49.5} small />

      <path d="M33,13 C47,13 52,24 51,36 C50,44 55,48 52,52 C46,55 44,48 43,44 L23,44 C22,48 20,55 14,52 C11,48 16,44 15,36 C14,24 19,13 33,13 Z" fill={hair} {...line} />
      <circle cx="33" cy="32" r="13.5" fill={skin} {...line} />
      <path d="M19.5,30 C19,14 47,14 46.5,30 C41,28 37,24 35,20 C31,27 26,29.5 19.5,30 Z" fill={hair} {...line} />
      {mood === 'neutral' && [23.5, 42.5].map((cx) => <ellipse key={cx} cx={cx} cy="38" rx="3" ry="2" fill="#f472b6" opacity="0.35" />)}
      {!covered && <>
        <ellipse cx="33" cy="8" rx="11" ry="3.2" stroke={OUTLINE} strokeWidth="4" />
        <ellipse cx="33" cy="8" rx="11" ry="3.2" stroke="#fbbf24" strokeWidth="2" />
      </>}

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={34} eyeDx={6.5} mouthY={39.5} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={38} rx={3} ry={2.2} />
    </PetSvg>
  );
}
