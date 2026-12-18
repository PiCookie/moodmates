/**
 * Schnabeltier im Retro-Stil
 *
 * Erkennungsmerkmale: flacher Entenschnabel, braunes Fell, Augen oben am Kopf, Schwimmhäute an Händen
 * und Füßen, breiter flacher Schwanz.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FUR: Record<Look, string> = {
  frozen:  '#c3d3ea',
  cold:    '#a79c92',
  neutral: '#8a6a52',
  warm:    '#94704f',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#ddd6cf',
  neutral: '#e6d3bb',
  warm:    '#ecd8b4',
};

const BILL: Record<Look, string> = {
  frozen:  '#9ec0ee',
  cold:    '#7f8e98',
  neutral: '#5f7f92',
  warm:    '#667f8a',
};

const WEB: Record<Look, string> = {
  frozen:  '#9ec0ee',
  cold:    '#b3a08c',
  neutral: '#d9954f',
  warm:    '#dc9a47',
};

export function Platypus({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const bill = BILL[mood];
  const web = WEB[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Flacher, breiter Schwanz ── */}
      <path d="M44,68 C52,66 60,66 62,70 C60,76 52,76 44,73 Z" fill={fur} {...line} />
      <path d="M52,68.5 L58,71 M52,72.5 L58,71" {...line} strokeWidth="0.9" opacity="0.5" />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M33,42 C46,42 53,52 52,64 C51,73 44,75 33,75 C22,75 15,73 14,64 C13,52 20,42 33,42 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="10" ry="9.5" fill={light} />

      {/* ── Hinterfüße mit Schwimmhäuten ── */}
      {[17, 49].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 8.5},73 C${cx - 8.5},68.5 ${cx + 8.5},68.5 ${cx + 8.5},73 C${cx + 8.5},76.8 ${cx + 5.8},77.3 ${cx + 4.4},75.8 C${cx + 3},77.6 ${cx - 3},77.6 ${cx - 4.4},75.8 C${cx - 5.8},77.3 ${cx - 8.5},76.8 ${cx - 8.5},73 Z`} fill={web} {...line} />
          <path d={`M${cx - 4.4},75.8 L${cx - 2.2},71 M${cx + 4.4},75.8 L${cx + 2.2},71`} {...line} strokeWidth="1" />
        </g>
      ))}

      {/* ── Arme auf dem Bauch, die Hände mit Schwimmhäuten ── */}
      <ellipse cx="24" cy="61" rx="4.4" ry="7.4" fill={fur} {...line} transform="rotate(-28 24 61)" />
      <ellipse cx="42" cy="61" rx="4.4" ry="7.4" fill={fur} {...line} transform="rotate(28 42 61)" />
      {[27.6, 38.4].map((x) => (
        <g key={x}>
          <path d={`M${x - 3.6},67.4 C${x - 3.6},65.2 ${x + 3.6},65.2 ${x + 3.6},67.4 C${x + 3.6},70.4 ${x + 2.5},70.8 ${x + 1.8},69.8 C${x + 1.2},71 ${x - 1.2},71 ${x - 1.8},69.8 C${x - 2.5},70.8 ${x - 3.6},70.4 ${x - 3.6},67.4 Z`} fill={web} {...line} strokeWidth="1.2" />
          <path d={`M${x - 1.8},69.8 L${x - 0.9},67 M${x + 1.8},69.8 L${x + 0.9},67`} {...line} strokeWidth="0.8" />
        </g>
      ))}

      {/* ── Runder Kopf ── */}
      <path d="M33,14 C45,14 50,22 50,31 C50,40 44,44 33,44 C22,44 16,40 16,31 C16,22 21,14 33,14 Z" fill={fur} {...line} />

      {/* ── Entenschnabel ── */}
      <path d="M33,32.5 C40,32.5 46,34.5 47.5,38.5 C48.5,43 44,47 33,47 C22,47 17.5,43 18.5,38.5 C20,34.5 26,32.5 33,32.5 Z" fill={bill} {...line} />
      <ellipse cx="28.5" cy="36.2" rx="1.1" ry="0.75" fill={OUTLINE} opacity="0.7" />
      <ellipse cx="37.5" cy="36.2" rx="1.1" ry="0.75" fill={OUTLINE} opacity="0.7" />
      <path d="M24,35.3 Q33,32.8 42,35.3" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.3" />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 12 }} right={{ x: 61, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={4} y={24} />

      <Face mood={mood} blinking={blinking} eyeY={24.5} eyeDx={8} mouthY={41.5} />
      <PetBlush mood={mood} leftCx={17.5} rightCx={48.5} cy={34} rx={3} ry={2.2} />
      <PetScarf mood={mood} x={18} y={47.5} width={30} knotCx={45} knotCy={53.5} small />
    </PetSvg>
  );
}
