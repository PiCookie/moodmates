/**
 * Roboterhund im Retro-Stil
 *
 * Erkennungsmerkmale: Schlappohren, Halsband, Antenne und Antennenschwanz.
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
import { OUTLINE } from '../shared';

const BODY: Record<Shade, string> = { own: '#aab7c4', blue: '#9fc0e8', yellow: '#d9c46a' };
const HEAD: Record<Shade, string> = { own: '#c3ced9', blue: '#bcd6f5', yellow: '#ecdc8c' };
const EAR: Record<Shade, string> = { own: '#5f7080', blue: '#3d5f94', yellow: '#9a7b28' };

export function RoboDog({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Eine Kopfbedeckung braucht den Platz oben auf dem Kopf
  const bare = useContext(WearContext).outfit?.head === undefined;
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      <Limb d="M47,62 Q58,58 56,48" color={METAL} width={3} />
      <circle cx="56" cy="47" r="3.2" fill="#e8663c" {...line} />
      <rect x="20" y="54" width="27" height="21" rx="9" fill={BODY[tint]} {...line} />
      {[19, 27, 35, 42].map((x, i) => (
        <rect key={x} x={x} y={i === 0 || i === 3 ? 70 : 72} width="7" height={i === 0 || i === 3 ? 13 : 11} rx="3" fill={METAL_DARK} {...line} />
      ))}
      <circle cx="41" cy="62" r="2" fill="#f4c542" {...line} />
      {bare && <>
        <path d="M33,22 L33,15" {...line} />
        <circle cx="33" cy="13" r="2.6" fill="#e8663c" {...line} />
      </>}
      <path d="M19,26 L9,22 Q6,34 13,42 L19,38 Z" fill={EAR[tint]} {...line} />
      <path d="M47,26 L57,22 Q60,34 53,42 L47,38 Z" fill={EAR[tint]} {...line} />
      <rect x="16" y="22" width="34" height="31" rx="11" fill={HEAD[tint]} {...line} />
      <ellipse cx="33" cy="45" rx="10" ry="7" fill="#eef2f6" {...line} />
      <rect x="30.5" y="40" width="5" height="3.6" rx="1.6" fill={OUTLINE} />
      <rect x="22" y="52" width="22" height="4" rx="2" fill="#e8663c" {...line} />
      <circle cx="33" cy="57.5" r="2.4" fill="#f4c542" {...line} />

      <PetScarf x={20} y={51} width={26} knotCx={41} knotCy={56.5} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={34} eyeDx={7.5} mouthY={46.5} />
      <PetBlush mood={mood} leftCx={21} rightCx={45} cy={40} rx={3} ry={2.2} />
    </PetSvg>
  );
}
