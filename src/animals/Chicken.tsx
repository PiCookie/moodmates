/**
 * Huhn im Retro-Stil
 *
 * Erkennungsmerkmale: roter Kamm, orangefarbener Schnabel mit Kehllappen, weißes Gefieder,
 * Flügel an den Seiten, Schwanzfedern, Füße mit drei Zehen.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const FEATHER: Record<Look, string> = {
  frozen:  '#e0ebfa',
  cold:    '#ecebe8',
  neutral: '#fff7e8',
  warm:    '#fff3d6',
};

const WING: Record<Look, string> = {
  frozen:  '#c3d7f3',
  cold:    '#d9d4cc',
  neutral: '#f6e3c3',
  warm:    '#f6dcae',
};

const COMB: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#c97c78',
  neutral: '#e8453c',
  warm:    '#e5452f',
};

const BEAK: Record<Look, string> = {
  frozen:  '#b6cdf0',
  cold:    '#cfa56a',
  neutral: '#f6a21e',
  warm:    '#f79b14',
};

export function Chicken({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const feather = FEATHER[mood];
  const wing = WING[mood];
  const comb = COMB[mood];
  const beak = BEAK[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanzfedern (hinter dem Körper) ── */}
      {[{ x: 53, y: 55, a: 20 }, { x: 56, y: 61, a: 50 }, { x: 53, y: 49, a: -5 }].map(({ x, y, a }) => (
        <ellipse key={a} cx={x} cy={y} rx="3.2" ry="8" fill={wing} {...line} transform={`rotate(${a} ${x} ${y})`} />
      ))}

      {/* ── Kamm (hinter dem Kopf) ── */}
      {[{ x: 27.5, y: 15.6, r: 3.5 }, { x: 33, y: 13, r: 4.2 }, { x: 38.5, y: 15.6, r: 3.5 }].map(({ x, y, r }) => (
        <circle key={x} cx={x} cy={y} r={r} fill={comb} {...line} />
      ))}

      {/* ── Runder Körper ── */}
      <path d="M33,41 C48,41 54,54 53,65 C52,74 44,75 33,75 C22,75 14,74 13,65 C12,54 18,41 33,41 Z" fill={feather} {...line} />
      <ellipse cx="33" cy="64" rx="10" ry="9.5" fill="white" opacity="0.7" />

      {/* ── Füße mit drei Zehen ── */}
      {[24, 42].map((x) => (
        <g key={x}>
          <path d={`M${x},73 L${x},76`} stroke={beak} strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M${x - 4.5},77.6 L${x},75.8 L${x + 4.5},77.6 M${x},75.8 L${x},78`} {...line} strokeWidth="3.6" />
          <path d={`M${x - 4.5},77.6 L${x},75.8 L${x + 4.5},77.6 M${x},75.8 L${x},78`} stroke={beak} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      ))}

      {/* ── Flügel an den Seiten ── */}
      <ellipse cx="15.5" cy="58" rx="5" ry="9.5" fill={wing} {...line} transform="rotate(12 15.5 58)" />
      <ellipse cx="50.5" cy="58" rx="5" ry="9.5" fill={wing} {...line} transform="rotate(-12 50.5 58)" />
      <path d="M13.5,56 Q15,59 14,62 M52.5,56 Q51,59 52,62" {...line} strokeWidth="1" opacity="0.6" />

      {/* ── Runder Kopf ── */}
      <ellipse cx="33" cy="29.5" rx="15" ry="14" fill={feather} {...line} />

      {/* ── Schnabel und Kehllappen ── */}
      <ellipse cx="33" cy="41.4" rx="2.4" ry="3.3" fill={comb} {...line} strokeWidth="1.2" />
      <path d="M28,32.4 C30,31 36,31 38,32.4 C37,35.8 35,38.2 33,39 C31,38.2 29,35.8 28,32.4 Z" fill={beak} {...line} strokeWidth="1.3" />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={2} y={30} />

      <Face mood={mood} blinking={blinking} eyeY={26.5} eyeDx={8.5} mouthY={38} mouth={false} />
      <PetBlush mood={mood} leftCx={19.5} rightCx={46.5} cy={34} rx={3.2} ry={2.3} />
      <PetScarf mood={mood} x={20} y={42} width={26} knotCx={43} knotCy={48} small />
    </PetSvg>
  );
}
