/**
 * Marienkäfer im Retro-Stil
 *
 * Erkennungsmerkmale: rote Flügeldecken mit schwarzen Punkten, dunkler Kopf mit hellem Gesicht, Fühler.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const SHELL: Record<Look, string> = {
  frozen:  '#a9c3f0',
  cold:    '#c9696a',
  neutral: '#e8453c',
  warm:    '#f2401f',
};

const DARK: Record<Look, string> = {
  frozen:  '#5d74a8',
  cold:    '#4f454b',
  neutral: '#3d2b2b',
  warm:    '#48302a',
};

const FACE: Record<Look, string> = {
  frozen:  '#dce8fb',
  cold:    '#e6d5cc',
  neutral: '#fbe0c4',
  warm:    '#fbd3ac',
};

export function Ladybug({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const shell = SHELL[mood];
  const dark = DARK[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Beinchen ── */}
      {['M15,56 L7,53', 'M13,64 L5,66', 'M19,72 L13,79', 'M51,56 L59,53', 'M53,64 L61,66', 'M47,72 L53,79'].map((d) => (
        <path key={d} d={d} stroke={dark} strokeWidth="3.2" strokeLinecap="round" />
      ))}

      {/* ── Runde Flügeldecken mit Punkten ── */}
      <ellipse cx="33" cy="58" rx="21" ry="19" fill={shell} {...line} />
      <path d="M33,42 L33,77" {...line} />
      {[[22, 55, 3.6], [44, 55, 3.6], [19, 66, 2.8], [47, 66, 2.8], [26, 70, 3.2], [40, 70, 3.2]].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={dark} />
      ))}

      {/* ── Fühler ── */}
      <path d="M26,16 C24,10 21,8 17,9 M40,16 C42,10 45,8 49,9" {...line} />
      {[17, 49].map((cx) => <circle key={cx} cx={cx} cy="9" r="2.6" fill={dark} {...line} />)}

      {/* ── Dunkler Kopf mit hellem Gesicht ── */}
      <ellipse cx="33" cy="30" rx="18" ry="17" fill={dark} {...line} />
      <path d="M33,21 C37,17 46,19 46,30 C46,40 40,45 33,45 C26,45 20,40 20,30 C20,19 29,17 33,21 Z" fill={FACE[mood]} />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 18 }} right={{ x: 62, y: 20 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={5} y={30} />

      <Face mood={mood} blinking={blinking} eyeY={29.5} eyeDx={6.6} mouthY={38} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={36} rx={2.8} ry={2.1} />
      <PetScarf mood={mood} x={19} y={42} width={28} knotCx={44} knotCy={48} small />
    </PetSvg>
  );
}
