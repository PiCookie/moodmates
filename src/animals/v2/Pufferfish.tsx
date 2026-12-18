/**
 * Kugelfisch im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: kugelrunder Körper mit Stacheln, große Augen, Kussmund.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#d8cf9a',
  neutral: '#fbc540',
  warm:    '#f8b52a',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#f4f1e0',
  neutral: '#fff3c4',
  warm:    '#ffefb4',
};

const SPINE: Record<Look, string> = {
  frozen:  '#93b4f0',
  cold:    '#a89c6a',
  neutral: '#d98f22',
  warm:    '#cc7d18',
};

export function PufferfishV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const spine = SPINE[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Stacheln rundherum ── */}
      <path d="M30.4,26.2 L33.0,18.5 L35.6,26.2 M40.7,27.5 L46.8,22.2 L45.2,30.1 M48.9,33.8 L56.8,32.2 L51.5,38.3 M52.8,43.4 L60.5,46.0 L52.8,48.6 M51.5,53.7 L56.8,59.8 L48.9,58.2 M45.2,61.9 L46.8,69.8 L40.7,64.5 M35.6,65.8 L33.0,73.5 L30.4,65.8 M25.3,64.5 L19.3,69.8 L20.8,61.9 M17.1,58.2 L9.2,59.8 L14.5,53.7 M13.2,48.6 L5.5,46.0 L13.2,43.4 M14.5,38.3 L9.2,32.2 L17.1,33.8 M20.8,30.1 L19.2,22.2 L25.3,27.5" fill={spine} {...line} strokeWidth="1.2" />

      {/* ── Kugelrunder Körper mit hellem Bauch ── */}
      <circle cx="33" cy="46" r="21" fill={fur} {...line} />
      <path d="M14,54 C20,49 46,49 52,54 C48,62 41,66 33,66 C25,66 18,62 14,54 Z" fill={light} />
      <g fill={spine} opacity="0.5">
        <circle cx="27" cy="29" r="1.2" />
        <circle cx="33" cy="27.5" r="1.5" />
        <circle cx="39" cy="29" r="1.2" />
      </g>

      {/* ── Seitenflossen ── */}
      <path d="M14,47 C8,43 4,46 6,50 C3,53 7,59 15,55 M52,47 C58,43 62,46 60,50 C63,53 59,59 51,55" fill={spine} {...line} />

      {/* ── Kussmund ── */}
      {(mood === 'neutral' || mood === 'warm') && (
        <>
          <ellipse cx="33" cy="51" rx="4.2" ry="3.6" fill="#f4845f" {...line} />
          <ellipse cx="33" cy="51.3" rx="1.6" ry="1.4" fill="#7f1d1d" />
        </>
      )}

      <PetSnowflakes mood={mood} left={{ x: 4, y: 16 }} right={{ x: 61, y: 18 }} />
      <PetSun mood={mood} cx={63} cy={12} />
      <PetSweat isHot={isHot} x={3} y={16} />
      {mood !== 'warm' && !(mood === 'neutral' && blinking) && [23.5, 42.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="39" rx="5.2" ry="5.6" fill="white" {...line} />
      ))}

      <Face mood={mood} blinking={blinking} eyeY={39} eyeDx={9.5} mouthY={52} mouth={mood === 'cold' || mood === 'frozen'} />
      <PetBlush mood={mood} leftCx={18.5} rightCx={47.5} cy={48} rx={3.5} ry={2.5} />
      <PetScarf mood={mood} x={15} y={58} width={36} knotCx={50} knotCy={63} />
    </PetSvg>
  );
}
