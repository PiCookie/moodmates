/**
 * Marienkäfer im Retro-Stil
 *
 * Erkennungsmerkmale: rote Flügeldecken mit schwarzen Punkten, dunkler Kopf mit hellem Gesicht, Fühler.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

const SHELL: Record<Shade, string> = {
  blue:   '#a9c3f0',
  own:    '#e8453c',
  yellow: '#f2401f',
};

const DARK: Record<Shade, string> = {
  blue:   '#5d74a8',
  own:    '#3d2b2b',
  yellow: '#48302a',
};

const FACE: Record<Shade, string> = {
  blue:   '#dce8fb',
  own:    '#fbe0c4',
  yellow: '#fbd3ac',
};

export function Ladybug({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Fühler, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const shell = SHELL[tint];
  const dark = DARK[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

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
      {!hatted && <>
        <path d="M26,16 C24,10 21,8 17,9 M40,16 C42,10 45,8 49,9" {...line} />
        {[17, 49].map((cx) => <circle key={cx} cx={cx} cy="9" r="2.6" fill={dark} {...line} />)}
      </>}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={14} y={42} width={38} knotCx={49} knotCy={48} />

      {/* ── Dunkler Kopf mit hellem Gesicht ── */}
      <ellipse cx="33" cy="30" rx="18" ry="17" fill={dark} {...line} />
      <path d="M33,21 C37,17 46,19 46,30 C46,40 40,45 33,45 C26,45 20,40 20,30 C20,19 29,17 33,21 Z" fill={FACE[tint]} />

      <PetSnowflakes left={{ x: 3, y: 18 }} right={{ x: 62, y: 20 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={29.5} eyeDx={6.6} mouthY={38} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
