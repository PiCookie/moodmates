/**
 * Bildschirmroboter im Retro-Stil
 *
 * Erkennungsmerkmale: Röhrenfernseher als Kopf mit zwei Antennen.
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

const CASE: Record<Shade, string> = { own: '#e8a05c', blue: '#6f9fd8', yellow: '#d6b84a' };
const BODY: Record<Shade, string> = { own: '#f4c542', blue: '#8ab4ec', yellow: '#e9d25a' };

export function ScreenRobot({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Eine Kopfbedeckung braucht den Platz oben auf dem Kopf
  const bare = useContext(WearContext).outfit?.head === undefined;
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      <Limb d="M28,68 L27,80" color={METAL_DARK} width={3.4} />
      <Limb d="M38,68 L39,80" color={METAL_DARK} width={3.4} />
      {[25, 41].map((cx) => <ellipse key={cx} cx={cx} cy="82" rx="6" ry="3" fill="#f4c542" {...line} />)}
      <Limb d="M23,56 Q13,58 12,66" color={METAL_DARK} width={3} />
      <Limb d="M43,55 Q53,58 54,66" color={METAL_DARK} width={3} />
      {[12, 54].map((cx) => <circle key={cx} cx={cx} cy="68" r="3.6" fill="#f4c542" {...line} />)}
      <rect x="22" y="49" width="22" height="22" rx="7" fill={BODY[tint]} {...line} />
      <circle cx="33" cy="57" r="2.6" fill="#e8663c" {...line} />
      <path d="M27,64 L39,64" {...line} />
      {bare && <>
        <path d="M26,17 L20,8 M40,17 L46,8" {...line} />
        {[20, 46].map((cx) => <circle key={cx} cx={cx} cy="8" r="2.4" fill="#e8663c" {...line} />)}
      </>}
      <rect x="11" y="16" width="44" height="34" rx="7" fill={CASE[tint]} {...line} />
      <rect x="16" y="21" width="34" height="24" rx="5" fill="#d9f7ee" {...line} />
      {mood === 'neutral' && [22, 44].map((cx) => <ellipse key={cx} cx={cx} cy="36" rx="3" ry="2" fill="#f472b6" opacity="0.35" />)}

      <PetScarf x={21} y={48} width={24} knotCx={39} knotCy={53.5} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={7} mouthY={37} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={36} rx={3} ry={2.2} />
    </PetSvg>
  );
}
