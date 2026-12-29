/**
 * Späherroboter im Retro-Stil
 *
 * Erkennungsmerkmale: Fernglas als Kopf, Kompass und Schwebedüse, ohne Mund.
 */

import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { METAL_DARK } from './robotParts';
import { OUTLINE } from '../shared';

const BODY: Record<Shade, string> = { own: '#3b82c4', blue: '#3b5bb6', yellow: '#a88f2a' };
const TUBE: Record<Shade, string> = { own: '#8ec5e8', blue: '#a9b9f2', yellow: '#e8d56e' };

export function ScoutRobot({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      <path d="M27,71 Q33,84 39,71 Z" fill="#5eead4" {...line} />
      <ellipse cx="17" cy="59" rx="4" ry="8.5" transform="rotate(28 17 59)" fill={TUBE[tint]} {...line} />
      <ellipse cx="49" cy="59" rx="4" ry="8.5" transform="rotate(-28 49 59)" fill={TUBE[tint]} {...line} />
      <path d="M33,46 C45,46 50,53 49,60 C47,69 40,73 33,73 C26,73 19,69 17,60 C16,53 21,46 33,46 Z" fill={BODY[tint]} {...line} />
      <circle cx="33" cy="64" r="4.6" fill="#f8fafc" {...line} />
      <path d="M33,64 L35.5,61.5" stroke="#e8663c" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="33" cy="64" r="1.1" fill={OUTLINE} />
      <rect x="29" y="42" width="8" height="6" rx="2" fill={METAL_DARK} {...line} />
      <rect x="27" y="25" width="12" height="9" rx="3" fill="#5f7080" {...line} />
      <circle cx="33" cy="24" r="2.6" fill="#e8a05c" {...line} />
      {[9, 35].map((x) => <rect key={x} x={x} y="17" width="22" height="27" rx="10" fill={TUBE[tint]} {...line} />)}
      {[20, 46].map((cx) => <circle key={cx} cx={cx} cy="31" r="8.6" fill="#eef2f6" {...line} />)}
      {mood === 'neutral' && [17, 49].map((cx) => <ellipse key={cx} cx={cx} cy="40" rx="3" ry="2" fill="#f472b6" opacity="0.35" />)}

      <PetScarf x={21} y={45} width={24} knotCx={39} knotCy={50.5} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={13} mouthY={42} mouth={false} />
      <PetBlush mood={mood} leftCx={17} rightCx={49} cy={40} rx={3} ry={2.2} />
    </PetSvg>
  );
}
