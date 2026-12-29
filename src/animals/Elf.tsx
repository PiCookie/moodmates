/**
 * Elf im Retro-Stil
 *
 * Erkennungsmerkmale: spitze Ohren, grüne Zipfelmütze mit Glöckchen, gezacktes Gewand, Schnabelschuhe.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { OUTLINE } from '../shared';

const SKIN: Record<Shade, string> = { own: '#f6d0b1', blue: '#d3e0f7', yellow: '#f4c29a' };
const TUNIC: Record<Shade, string> = { own: '#2f8f5b', blue: '#3b6fb6', yellow: '#8a9a2a' };
const HAIR: Record<Shade, string> = { own: '#a0582f', blue: '#6478b8', yellow: '#b07a1f' };

export function Elf({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Eine eigene Kopfbedeckung ersetzt die Zipfelmütze
  const bare = useContext(WearContext).outfit?.head === undefined;
  const skin = SKIN[tint];
  const tunic = TUNIC[tint];
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${33 + s * 6},70 L${33 + s * 7},80 L${33 + s * 9},80 L${33 + s * 11},70 Z`} fill="#fafaf9" {...line} />
          <path d={`M${33 + s * 4},79 C${33 + s * 9},76 ${33 + s * 13},80 ${33 + s * 17},76 C${33 + s * 19},81 ${33 + s * 13},85 ${33 + s * 4},83 Z`} fill="#d63a3a" {...line} />
          {/* Ärmel beginnen unter dem Gewand an der Schulter */}
          <path d={`M${33 + s * 6},53 Q${33 + s * 15},56 ${33 + s * 19},64`} stroke={OUTLINE} strokeWidth="9" strokeLinecap="round" />
          <path d={`M${33 + s * 6},53 Q${33 + s * 15},56 ${33 + s * 19},64`} stroke={tunic} strokeWidth="6" strokeLinecap="round" />
          <circle cx={33 + s * 19.5} cy="66.5" r="3.6" fill={skin} {...line} />
        </g>
      ))}
      <path d="M33,47 C41,47 45,58 47,72 L42,69 L37.5,74 L33,69.5 L28.5,74 L24,69 L19,72 C21,58 25,47 33,47 Z" fill={tunic} {...line} />
      <rect x="21.5" y="60" width="23" height="4.5" fill="#2f2a2a" {...line} />
      <rect x="30" y="59" width="6" height="6.5" rx="1" fill="#f4c542" {...line} />

      {[-1, 1].map((s) => (
        <path key={s} d={`M${33 + s * 13},30 C${33 + s * 19},28 ${33 + s * 24},24 ${33 + s * 26},21 C${33 + s * 26},29 ${33 + s * 22},38 ${33 + s * 13},40 Z`} fill={skin} {...line} />
      ))}
      <circle cx="33" cy="34" r="15" fill={skin} {...line} />
      <path d="M19,29 C21,18 45,18 47,29 C42,27 39,24.5 37,23 C33,28 26,30 19,29 Z" fill={HAIR[tint]} {...line} />
      {bare && <>
        <path d="M17.5,25 C19,11 30,4 40,5 C48,6 55,11 56,19 C51,15 46,15 45,17 C47,19 48,22 48.5,25 Z" fill={tunic} {...line} />
        <path d="M16,24 Q33,17.5 50,24 L49.5,28 Q33,22.5 16.5,28 Z" fill="#d63a3a" {...line} />
        <circle cx="56" cy="21" r="3.4" fill="#f4c542" {...line} />
      </>}
      <path d="M23,47 L27,52.5 L30,48.5 L33,54 L36,48.5 L39,52.5 L43,47 Q33,51 23,47 Z" fill="#d63a3a" {...line} />
      {mood === 'neutral' && [23, 43].map((cx) => <ellipse key={cx} cx={cx} cy="40" rx="3" ry="2" fill="#f472b6" opacity="0.35" />)}

      <PetScarf x={22} y={46} width={22} knotCx={39} knotCy={51.5} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={35} eyeDx={6.5} mouthY={41.5} />
      <PetBlush mood={mood} leftCx={23} rightCx={43} cy={40} rx={3} ry={2.2} />
    </PetSvg>
  );
}
