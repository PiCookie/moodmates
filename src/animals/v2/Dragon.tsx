/**
 * Drache im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: Hörner, Flügel, geschuppter Bauch, Schwanz mit Pfeilspitze; Feueratem (warm) und Eisatem (frozen).
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { OUTLINE } from '../../shared';
import { Face, IVORY, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#a9d8bf',
  neutral: '#5fcf7a',
  warm:    '#f2b63a',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#e4f4e9',
  neutral: '#e4f6c4',
  warm:    '#ffedb8',
};

const ACCENT: Record<Look, string> = {
  frozen:  '#6f8fd6',
  cold:    '#4f9a7e',
  neutral: '#2f9e57',
  warm:    '#e0701f',
};

export function DragonV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];
  const accent = ACCENT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Flügel ── */}
      <path d="M22,50 C16,40 9,36 3,37 C6,42 6,46 4,50 C8,48 11,50 12,54 C15,52 18,54 19,58 Z M44,50 C50,40 57,36 63,37 C60,42 60,46 62,50 C58,48 55,50 54,54 C51,52 48,54 47,58 Z" fill={light} {...line} />

      {/* ── Schwanz mit Pfeilspitze ── */}
      <path d="M45,70 C56,73 62,68 60,61" {...line} strokeWidth="8" />
      <path d="M45,70 C56,73 62,68 60,61" stroke={fur} strokeWidth="5" strokeLinecap="round" />
      <path d="M60,53 L65,62 Q60,60 55,63 Z" fill={accent} {...line} />

      {/* ── Körper mit geschupptem Bauch ── */}
      <path d="M22,48 C15,56 13,68 19,74 L47,74 C53,68 51,56 44,48 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="62" rx="9" ry="11" fill={light} />
      <path d="M26,58 Q33,61 40,58 M25,63.5 Q33,66.5 41,63.5 M26.5,69 Q33,71.5 39.5,69" {...line} strokeWidth="0.9" opacity="0.45" />

      {/* ── Füße mit Krallen und kurze Arme ── */}
      {[20, 46].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="73" rx="7.5" ry="4.5" fill={fur} {...line} />
          {[-3, 0, 3].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy="75" rx="0.95" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}
      <ellipse cx="24" cy="59" rx="3.8" ry="6" fill={fur} {...line} transform="rotate(-30 24 59)" />
      <ellipse cx="42" cy="59" rx="3.8" ry="6" fill={fur} {...line} transform="rotate(30 42 59)" />

      {/* ── Hörner und Zacken ── */}
      <path d="M21,22 C16,21 11,17 10,11 C14,14 20,14 27,18 Z M45,22 C50,21 55,17 56,11 C52,14 46,14 39,18 Z" fill={IVORY} {...line} />
      <path d="M29.5,19 L33,12 L36.5,19 Z M15,32 L8,31 L14,39 Z M51,32 L58,31 L52,39 Z" fill={accent} {...line} />

      {/* ── Kopf mit breiter Schnauze ── */}
      <path d="M33,17 C45,17 52,25 52,35 C52,47 43,53 33,53 C23,53 14,47 14,35 C14,25 21,17 33,17 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="44" rx="11.5" ry="7" fill={light} />
      {[29.5, 36.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="40.5" rx="1.2" ry="1.5" fill={OUTLINE} />
      ))}

      <PetSnowflakes mood={mood} left={{ x: 4, y: 12 }} right={{ x: 61, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={3} y={14} />

      <Face mood={mood} blinking={blinking} eyeY={31.5} eyeDx={9} mouthY={45} />
      <PetBlush mood={mood} leftCx={19.5} rightCx={46.5} cy={40} rx={3.2} ry={2.4} />
      <PetScarf mood={mood} x={17} y={50} width={32} knotCx={46} knotCy={57} />

      {/* ── Atem: Feuer (warm), Eis (frozen) ── */}
      {mood === 'warm' && (
        <>
          <path d="M37,49 C45,48 47,53 53,52 C51,55 53,57 56,57 C51,62 44,61 42,57 C39,55 37,52 37,49 Z" fill="#f97316" {...line} strokeWidth="1.1" />
          <path d="M40,51 C44,51 45,55 50,55 C47,58 43,57 41,54 Z" fill="#fde047" />
        </>
      )}
      {mood === 'frozen' && (
        <>
          {[[43, 49, 2], [49, 51, 2.8], [56, 49, 2.2]].map(([cx, cy, r]) => (
            <circle key={cx} cx={cx} cy={cy} r={r} fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
          ))}
        </>
      )}
    </PetSvg>
  );
}
