/**
 * Schnecke im Retro-Stil
 *
 * Erkennungsmerkmale: Schneckenhaus mit Spirale, Stielaugen-Fühler, weicher Kriechfuß.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const SKIN: Record<Look, string> = {
  frozen:  '#cfe0f7',
  cold:    '#cbd6b4',
  neutral: '#bfe08a',
  warm:    '#cfe07a',
};

const SHELL: Record<Look, string> = {
  frozen:  '#8fabdd',
  cold:    '#b39079',
  neutral: '#d98b4a',
  warm:    '#e68a35',
};

const SWIRL: Record<Look, string> = {
  frozen:  '#dce8fb',
  cold:    '#d9c3ad',
  neutral: '#f7c98a',
  warm:    '#ffc97a',
};

export function Snail({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const skin = SKIN[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={35} />
      <PetIcicles mood={mood} y={76} />

      {/* ── Haus mit Spirale ── */}
      <circle cx="44" cy="52" r="21" fill={SHELL[mood]} {...line} />
      <path d="M44,52 C47,49 51,53 49,57 C46,62 38,59 38,52 C38,43 49,40 55,46 C62,54 57,68 45,69" stroke={SWIRL[mood]} strokeWidth="3.4" strokeLinecap="round" fill="none" />

      {/* ── Fuß und Hals ── */}
      <path d="M12,40 C10,56 8,64 5,72 C3,78 8,79 16,79 L55,79 C64,79 66,74 62,73 C52,73 42,72 36,66 C33,60 32,52 32,40 Z" fill={skin} {...line} />

      {/* ── Fühler mit Knubbeln ── */}
      {['M14,22 C12,15 10,12 7,9', 'M28,22 C30,15 32,12 35,9'].map((d) => (
        <g key={d}>
          <path d={d} {...line} strokeWidth="4.6" />
          <path d={d} stroke={skin} strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      ))}
      {[7, 35].map((cx) => <circle key={cx} cx={cx} cy="8.5" r="3.4" fill={skin} {...line} />)}

      {/* ── Kopf ── */}
      <ellipse cx="21" cy="33" rx="16" ry="14.5" fill={skin} {...line} />

      <PetSnowflakes mood={mood} left={{ x: -1, y: 22 }} right={{ x: 55, y: 14 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={-2} y={42} />

      {/* Das Gesicht sitzt links, also um 12 nach links verschoben */}
      <g transform="translate(-12 0)">
        <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={6.5} mouthY={39} />
      </g>
      <PetBlush mood={mood} leftCx={10.5} rightCx={31.5} cy={37.5} rx={2.8} ry={2.1} />
      <PetScarf mood={mood} x={9} y={46} width={27} knotCx={33} knotCy={52} small />
    </PetSvg>
  );
}
