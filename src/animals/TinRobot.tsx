/**
 * Blechroboter im Retro-Stil
 *
 * Erkennungsmerkmale: Antenne, Ohrschrauben, Kontrolllämpchen.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { Limb, METAL, METAL_DARK } from './robotParts';

const BODY: Record<Shade, string> = { own: '#aab7c4', blue: '#9fc0e8', yellow: '#d9c46a' };
const HEAD: Record<Shade, string> = { own: '#c3ced9', blue: '#bcd6f5', yellow: '#ecdc8c' };

export function TinRobot({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Eine Kopfbedeckung braucht den Platz oben auf dem Kopf
  const bare = useContext(WearContext).outfit?.head === undefined;
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      {[20, 36].map((x) => <rect key={x} x={x} y="74" width="10" height="10" rx="3" fill={METAL_DARK} {...line} />)}
      <Limb d="M19,56 Q11,60 11,68" color={METAL} />
      <Limb d="M47,56 Q55,60 55,68" color={METAL} />
      {[11, 55].map((cx) => <circle key={cx} cx={cx} cy="70" r="3.6" fill="#e8663c" {...line} />)}
      <rect x="18" y="49" width="30" height="27" rx="6" fill={BODY[tint]} {...line} />
      <rect x="24" y="55" width="18" height="13" rx="3" fill="#eef2f6" {...line} />
      {[['#e8663c', 28.5], ['#f4c542', 33], ['#2f8f5b', 37.5]].map(([color, cx]) => <circle key={color} cx={cx} cy="61.5" r="2.2" fill={color as string} {...line} />)}
      <rect x="29" y="45" width="8" height="6" rx="1" fill={METAL_DARK} {...line} />
      {bare && <>
        <path d="M33,20 L33,13" {...line} />
        <circle cx="33" cy="11" r="3.2" fill="#e8663c" {...line} />
      </>}
      {[12, 49].map((x) => <rect key={x} x={x} y="28" width="5" height="11" rx="2" fill="#e8663c" {...line} />)}
      <rect x="16" y="19" width="34" height="28" rx="8" fill={HEAD[tint]} {...line} />
      {mood === 'neutral' && [22, 44].map((cx) => <ellipse key={cx} cx={cx} cy="38" rx="3" ry="2" fill="#f472b6" opacity="0.35" />)}

      <PetScarf x={20} y={45.5} width={26} knotCx={40} knotCy={51} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={32} eyeDx={7} mouthY={39} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={38} rx={3} ry={2.2} />
    </PetSvg>
  );
}
