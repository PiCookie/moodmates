/**
 * Kugelroboter im Retro-Stil
 *
 * Erkennungsmerkmale: weiße Kugeln, dunkles Visier mit leuchtenden Augen, blauer Gürtel.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetFrozenEyes,
} from '../petParts';
import { line } from './v2/shared';
import { eyesOpen } from '../shared';

const SHELL: Record<Shade, string> = { own: '#f8fafc', blue: '#dbeafe', yellow: '#fef3c7' };
const TRIM: Record<Shade, string> = { own: '#3b6fb6', blue: '#4f46a5', yellow: '#b07a1f' };
const GLOW = '#5eead4';

export function OrbRobot({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Eine Kopfbedeckung braucht den Platz der Antenne
  const bare = useContext(WearContext).outfit?.head === undefined;
  const shell = SHELL[tint];
  const trim = TRIM[tint];
  const glow = { fill: 'none', stroke: GLOW, strokeLinecap: 'round' } as const;
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      {[25, 41].map((cx) => <ellipse key={cx} cx={cx} cy="81" rx="7" ry="3.5" fill={trim} {...line} />)}
      <ellipse cx="17" cy="63" rx="4.2" ry="9" transform="rotate(30 17 63)" fill={shell} {...line} />
      <ellipse cx="49" cy="63" rx="4.2" ry="9" transform="rotate(-30 49 63)" fill={shell} {...line} />
      <circle cx="33" cy="64" r="16" fill={shell} {...line} />
      <path d="M17.5,61 Q33,67 48.5,61" fill="none" stroke={trim} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="33" cy="72" r="4" fill={GLOW} {...line} />
      {bare && <>
        <path d="M33,18 L33,12" {...line} />
        <circle cx="33" cy="10" r="2.8" fill={GLOW} {...line} />
      </>}
      <ellipse cx="33" cy="33" rx="20" ry="16" fill={shell} {...line} />
      <rect x="18.5" y="25" width="29" height="19" rx="9.5" fill="#1f2d44" {...line} />
      {[12.5, 53.5].map((cx) => <ellipse key={cx} cx={cx} cy="33" rx="2.6" ry="5" fill={trim} {...line} />)}

      <PetScarf x={22} y={46} width={22} knotCx={39} knotCy={51.5} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      {/* Augen und Mund leuchten auf dem Visier, die übrigen Gesichter übernehmen die Farbe aus anchors.ts */}
      {eyesOpen(mood) && [26.5, 39.5].map((cx) => (blinking
        ? <path key={cx} d={`M${cx - 2.6},33 L${cx + 2.6},33`} {...glow} strokeWidth="1.6" />
        : <ellipse key={cx} cx={cx} cy="33" rx="2.6" ry="3.4" fill={GLOW} />))}
      {mood === 'neutral' && <path d="M29,39 Q31,41 33,39.5 Q35,41 37,39" {...glow} strokeWidth="1.2" />}
      {mood === 'frozen' && <path d="M27,40 Q28.5,38 30,40 Q31.5,42 33,40 Q34.5,38 36,40 Q37.5,42 39,40" {...glow} strokeWidth="1.2" />}
      <PetFrozenEyes mood={mood} leftBox={{ l: 23.5, t: 30, r: 29.5, b: 36 }} rightBox={{ l: 36.5, t: 30, r: 42.5, b: 36 }} />
    </PetSvg>
  );
}
