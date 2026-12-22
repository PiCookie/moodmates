/**
 * Schaf im Retro-Stil
 *
 * Erkennungsmerkmale: dicke Wollwolke an Körper und Kopf, helles Gesicht mit seitlichen Ohren,
 * dunkle Beine mit Hufen.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const WOOL: Record<Look, string> = {
  frozen:  '#e4eefc',
  cold:    '#f0efed',
  neutral: '#fdfaf3',
  warm:    '#fff6e0',
};

const FACE: Record<Look, string> = {
  frozen:  '#cfe0f7',
  cold:    '#d9cfca',
  neutral: '#ecd7c1',
  warm:    '#efd5b6',
};

const EAR: Record<Look, string> = {
  frozen:  '#aac4ee',
  cold:    '#b9aca5',
  neutral: '#c9a98d',
  warm:    '#cfa684',
};

const LEG: Record<Look, string> = {
  frozen:  '#8fa6cf',
  cold:    '#76706d',
  neutral: '#5d4c42',
  warm:    '#684b3b',
};

const BODY_WOOL = [
  { cx: 22, cy: 57, r: 8.6 }, { cx: 44, cy: 57, r: 8.6 }, { cx: 33, cy: 53, r: 10.2 },
  { cx: 19, cy: 67, r: 7.4 }, { cx: 47, cy: 67, r: 7.4 }, { cx: 33, cy: 66, r: 9.6 },
];

const HEAD_WOOL = [
  { cx: 26.5, cy: 17.5, r: 4.8 }, { cx: 33, cy: 15, r: 5.4 }, { cx: 39.5, cy: 17.5, r: 4.8 },
];

export function Sheep({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const wool = WOOL[mood];
  const face = FACE[mood];
  const ear = EAR[mood];
  const leg = LEG[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Ohren seitlich (hinter dem Kopf) ── */}
      <ellipse cx="17" cy="29" rx="6.5" ry="3.3" fill={ear} {...line} transform="rotate(22 17 29)" />
      <ellipse cx="49" cy="29" rx="6.5" ry="3.3" fill={ear} {...line} transform="rotate(-22 49 29)" />

      {/* ── Wollkörper: erst die Umrisse, dann die Füllung darüber, damit innen keine Linien bleiben ── */}
      {BODY_WOOL.map((c) => (
        <circle key={`o${c.cx}-${c.cy}`} cx={c.cx} cy={c.cy} r={c.r} fill={wool} {...line} />
      ))}
      {BODY_WOOL.map((c) => (
        <circle key={`f${c.cx}-${c.cy}`} cx={c.cx} cy={c.cy} r={c.r} fill={wool} />
      ))}

      {/* ── Hinterbeine mit Hufen ── */}
      {[17, 49].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="71" rx="6.4" ry="5.2" fill={leg} {...line} />
          <path d={`M${cx},68.6 L${cx},73.6`} stroke={wool} strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
        </g>
      ))}

      {/* ── Arme auf dem Bauch ── */}
      <ellipse cx="25" cy="62" rx="4" ry="7.2" fill={leg} {...line} transform="rotate(-28 25 62)" />
      <ellipse cx="41" cy="62" rx="4" ry="7.2" fill={leg} {...line} transform="rotate(28 41 62)" />

      {/* ── Wollschopf (hinter dem Gesicht) ── */}
      {HEAD_WOOL.map((c) => (
        <circle key={`o${c.cx}`} cx={c.cx} cy={c.cy} r={c.r} fill={wool} {...line} />
      ))}

      {/* ── Helles Gesicht ── */}
      <path d="M33,17 C42,17 46,24 46,32 C46,41 40.5,46 33,46 C25.5,46 20,41 20,32 C20,24 24,17 33,17 Z" fill={face} {...line} />
      {HEAD_WOOL.map((c) => (
        <circle key={`f${c.cx}`} cx={c.cx} cy={c.cy + 0.6} r={c.r - 0.2} fill={wool} />
      ))}
      <ellipse cx="33" cy="35" rx="2.7" ry="1.9" fill={OUTLINE} opacity="0.85" />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={2} y={30} />

      <Face mood={mood} blinking={blinking} eyeY={28} eyeDx={6.6} mouthY={39.6} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={34} rx={2.8} ry={2.1} />
      <PetScarf mood={mood} x={20} y={45.5} width={26} knotCx={43} knotCy={51.5} small />
    </PetSvg>
  );
}
