/**
 * Einhorn im Retro-Stil
 *
 * Erkennungsmerkmale: gedrehtes Horn, weißer Pferdekörper, Regenbogenmähne und -schweif (je Stimmung getönt), Hufe.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const COAT: Record<Look, string> = {
  frozen:  '#dbe8fb',
  cold:    '#eeecef',
  neutral: '#fdfbf7',
  warm:    '#fff5e2',
};

const MUZZLE: Record<Look, string> = {
  frozen:  '#c3d5f4',
  cold:    '#e3d6dc',
  neutral: '#f8dde0',
  warm:    '#fbd8c8',
};

// Drei Farben je Stimmung: eisblau, pastellrosa, helles Regenbogenschimmern, goldgelb.
const MANE: Record<Look, [string, string, string]> = {
  frozen:  ['#7fa8ec', '#a9c8f6', '#d3e6fd'],
  cold:    ['#e79ab8', '#f3bcd0', '#fbdbe6'],
  neutral: ['#f7b8c8', '#c9b8f0', '#b4e0ee'],
  warm:    ['#f29a2e', '#fbbf24', '#fde47a'],
};

const HORN: Record<Look, string> = {
  frozen:  '#b9cdf2',
  cold:    '#e6c98a',
  neutral: '#f7cd4d',
  warm:    '#ffc62b',
};

export function Unicorn({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const coat = COAT[mood];
  const [m1, m2, m3] = MANE[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schweif ── */}
      <path d="M45,66 C58,62 65,66 62,78 C58,74 55,76 56,80 C49,79 44,74 45,66 Z" fill={m1} {...line} />
      <path d="M47,68 C55,66 60,69 59.5,75 C55,73 51,73 47,68 Z" fill={m2} />

      {/* ── Mähne hinter dem Kopf ── */}
      <path d="M27,15 C14,17 9,28 14,35 C7,39 8,49 15,51 C12,56 17,61 23,57 L27,30 Z" fill={m1} {...line} />
      <path d="M24,18 C16,22 13,29 17,35 C12,40 12,47 18,49 C17,53 20,55 23,53 L26,28 Z" fill={m2} />
      <path d="M39,15 C50,17 55,26 52,33 C58,36 58,44 52,47 C54,52 49,55 45,52 L39,30 Z" fill={m2} {...line} />
      <path d="M43,20 C49,23 51,28 49,33 C53,37 52,42 48,44 L43,32 Z" fill={m3} />

      {/* ── Ohren ── */}
      <path d="M21,25 C17,19 17,13 19,11 C23,12 27,16 28,20 Z M45,25 C49,19 49,13 47,11 C43,12 39,16 38,20 Z" fill={coat} {...line} />
      <path d="M21.5,21 C20,18 20,15.5 20.5,14.5 C22.5,15.5 24,17 25,19 Z M44.5,21 C46,18 46,15.5 45.5,14.5 C43.5,15.5 42,17 41,19 Z" fill={MUZZLE[mood]} />

      {/* ── Körper ── */}
      <path d="M22,48 C15,56 13,68 19,74 L47,74 C53,68 51,56 44,48 Z" fill={coat} {...line} />

      {/* ── Vorderbeine und Hinterhufe ── */}
      {[18, 48].map((cx) => (
        <ellipse key={cx} cx={cx} cy="72.5" rx="6.6" ry="4.8" fill={coat} {...line} />
      ))}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},57 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},57`} fill={coat} {...line} />
          <path d={`M${x},71.5 L${x + 8.5},71.5 L${x + 8.5},73.5 C${x + 8},77.5 ${x + 0.5},77.5 ${x},73.5 Z`} fill={HORN[mood]} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Kopf ── */}
      <path d="M33,17 C43,17 49,24 49,33 C49,40 45,43 44,46 C43,52 38,54 33,54 C28,54 23,52 22,46 C21,43 17,40 17,33 C17,24 23,17 33,17 Z" fill={coat} {...line} />
      <ellipse cx="33" cy="45.5" rx="10.5" ry="7.5" fill={MUZZLE[mood]} />
      {[29, 37].map((cx) => (
        <ellipse key={cx} cx={cx} cy="43" rx="1.1" ry="1.5" fill={OUTLINE} opacity="0.75" />
      ))}

      {/* ── Stirnlocke und gedrehtes Horn ── */}
      <path d="M29.5,19 L33,1 L36.5,19 Z" fill={HORN[mood]} {...line} strokeWidth="1.3" />
      <path d="M31,13 L35,11 M30.4,16.5 L35.8,14.5 M32,8.5 L34,7.2" {...line} strokeWidth="0.9" opacity="0.6" />
      <path d="M33,17 C40,16 45,20 45,27 C41,26 38,24 37,22 C35,25 31,26 27,25 C28,20 30,17.5 33,17 Z" fill={m1} {...line} strokeWidth="1.2" />
      <path d="M33,18.5 C38,18.5 41,20.5 42.5,23.5 C39,23 36,20.5 33,21.5 Z" fill={m3} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 12 }} right={{ x: 61, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={20} />

      <Face mood={mood} blinking={blinking} eyeY={31.5} eyeDx={8} mouthY={47.5} />
      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={39} rx={3} ry={2.2} />
      <PetScarf mood={mood} x={19} y={51} width={28} knotCx={44} knotCy={57} small />
    </PetSvg>
  );
}
