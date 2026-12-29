/**
 * Kettenroboter im Retro-Stil
 *
 * Erkennungsmerkmale: Kuppelkopf mit Setzling, Pflanzkiste und Raupenketten.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { Limb, METAL_DARK } from './robotParts';

const BODY: Record<Shade, string> = { own: '#6fae7a', blue: '#5f93c4', yellow: '#a9ad4a' };
const DOME: Record<Shade, string> = { own: '#a8d5b0', blue: '#b3d2f0', yellow: '#e2e08c' };

export function TrackRobot({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Eine Kopfbedeckung braucht den Platz oben auf dem Kopf
  const bare = useContext(WearContext).outfit?.head === undefined;
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      <Limb d="M19,59 Q10,60 10,68" color={METAL_DARK} width={3} />
      <Limb d="M47,59 Q56,60 56,68" color={METAL_DARK} width={3} />
      {[10, 56].map((cx) => <circle key={cx} cx={cx} cy="70" r="3.6" fill="#e8a05c" {...line} />)}
      <rect x="10" y="72" width="46" height="13" rx="6.5" fill="#5f7080" {...line} />
      {[17, 27.7, 38.3, 49].map((cx) => <circle key={cx} cx={cx} cy="78.5" r="3.4" fill="#c3ced9" {...line} />)}
      <rect x="19" y="52" width="28" height="21" rx="6" fill={BODY[tint]} {...line} />
      <rect x="24" y="61" width="18" height="9" rx="2" fill="#a9714b" {...line} />
      <path d="M29,61 Q28,56 25,56 M29,61 Q30,57 33,56" fill="none" stroke="#2f8f5b" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="37" cy="59" r="2.6" fill="#f472b6" {...line} />
      <rect x="29" y="47" width="8" height="7" rx="1" fill={METAL_DARK} {...line} />
      {bare && <>
        <path d="M33,21 L33,13" stroke="#2f8f5b" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M33,14 Q24,15 23,7 Q32,6 33,14 Z" fill="#7cc36b" {...line} />
        <path d="M33,14 Q42,14 44,6 Q35,5 33,14 Z" fill="#7cc36b" {...line} />
      </>}
      <path d="M14,44 C14,27 22,20 33,20 C44,20 52,27 52,44 Q52,49 46,49 L20,49 Q14,49 14,44 Z" fill={DOME[tint]} {...line} />
      {mood === 'neutral' && [21.5, 44.5].map((cx) => <ellipse key={cx} cx={cx} cy="41" rx="3" ry="2" fill="#f472b6" opacity="0.35" />)}

      <PetScarf x={20} y={47.5} width={26} knotCx={40} knotCy={53} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={35} eyeDx={7} mouthY={42} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={41} rx={3} ry={2.2} />
    </PetSvg>
  );
}
