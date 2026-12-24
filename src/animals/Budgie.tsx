/**
 * Wellensittich im Retro-Stil
 *
 * Erkennungsmerkmale: gelbes Gesicht, gestreifter Hinterkopf, Wangenflecken, Hakenschnabel, langer Schwanz, Sitzstange.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const BODY: Record<Look, string> = {
  frozen:  '#b7d0f7',
  cold:    '#8fbfc4',
  neutral: '#4fc3d9',
  warm:    '#46c6d4',
};

const WING: Record<Look, string> = {
  frozen:  '#dce8fb',
  cold:    '#dcdcd4',
  neutral: '#eaf6f8',
  warm:    '#fbf6e2',
};

const FACE: Record<Look, string> = {
  frozen:  '#eef5ff',
  cold:    '#ecdf9c',
  neutral: '#ffe25c',
  warm:    '#ffd83f',
};

const BEAK: Record<Look, string> = {
  frozen:  '#b6c4ea',
  cold:    '#c9a574',
  neutral: '#f2a93b',
  warm:    '#f7a82c',
};

export function Budgie({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const body = BODY[mood];
  const face = FACE[mood];
  const beak = BEAK[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={76} />

      {/* ── Langer Schwanz ── */}
      <path d="M38,66 C44,72 50,79 54,86 C48,85 41,80 34,71 Z" fill={body} {...line} />

      {/* ── Körper ── */}
      <path d="M33,40 C44,40 49,52 48,61 C47,70 41,74 33,74 C25,74 19,70 18,61 C17,52 22,40 33,40 Z" fill={body} {...line} />

      {/* ── Flügel mit Wellenzeichnung ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          <path d="M22,46 C14,50 11,60 14,70 C20,69 24,64 25,56 Z" fill={WING[mood]} {...line} />
          <path d="M15,57 Q18,59 21,56 M14.5,62 Q17.5,64 21,61 M15,66.5 Q17,68 19.5,66" {...line} strokeWidth="1" />
        </g>
      ))}

      {/* ── Sitzstange und Füße ── */}
      <rect x="8" y="75.5" width="50" height="4.5" rx="2.2" fill="#b7804a" {...line} strokeWidth="1.2" />
      {[27, 39].map((x) => (
        <path key={x} d={`M${x - 2.5},73 L${x - 2.5},78 M${x + 2.5},73 L${x + 2.5},78`} stroke={beak} strokeWidth="2.4" strokeLinecap="round" />
      ))}

      {/* ── Kopf: gelbes Gesicht, gestreifter Hinterkopf ── */}
      <ellipse cx="33" cy="29" rx="17" ry="16.5" fill={face} {...line} />
      <path d="M20,19 Q24,19 26,23 M17,25 Q21,25 23,29 M46,19 Q42,19 40,23 M49,25 Q45,25 43,29 M27,14 Q29,16 29,19 M39,14 Q37,16 37,19 M33,13 L33,18" {...line} strokeWidth="1.1" />

      {/* ── Wangenflecken ── */}
      {[23.5, 42.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="39" rx="2.8" ry="2.2" fill="#6c5ce0" />
      ))}

      {/* ── Nasenhaut und Hakenschnabel ── */}
      <path d="M29.5,34.5 C30,32 36,32 36.5,34.5 Z" fill="#6c9be8" {...line} strokeWidth="1" />
      <path d="M29.5,34.5 C31,34 35,34 36.5,34.5 C36,38.5 34.5,41 33,41 C31.5,39 30,37 29.5,34.5 Z" fill={beak} {...line} strokeWidth="1.2" />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={4} y={32} />

      <Face mood={mood} blinking={blinking} eyeY={28} eyeDx={8} mouthY={39} mouth={false} />
      <PetBlush mood={mood} leftCx={19.5} rightCx={46.5} cy={34} rx={2.6} ry={2} />
      <PetScarf mood={mood} x={21} y={43} width={24} knotCx={42} knotCy={49} small />
    </PetSvg>
  );
}
