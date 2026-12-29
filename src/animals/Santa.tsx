/**
 * Weihnachtsmann im Retro-Stil
 *
 * Erkennungsmerkmale: roter Mantel mit Gürtel, weißer Bart, Zipfelmütze mit Bommel.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const SKIN: Record<Shade, string> = { own: '#f6d0b1', blue: '#d3e0f7', yellow: '#f4c29a' };
const COAT: Record<Shade, string> = { own: '#d63a3a', blue: '#4f6fc4', yellow: '#e0a526' };
const BEARD: Record<Shade, string> = { own: '#fafaf9', blue: '#eef4ff', yellow: '#fffbeb' };
const MITT: Record<Shade, string> = { own: '#2f8f5b', blue: '#3b82a6', yellow: '#7a9a2f' };

export function Santa({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Eine eigene Kopfbedeckung ersetzt die Zipfelmütze
  const bare = useContext(WearContext).outfit?.head === undefined;
  const coat = COAT[tint];
  const beard = BEARD[tint];
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      {[25, 41].map((cx) => <ellipse key={cx} cx={cx} cy="79" rx="8" ry="5" fill="#2f2a2a" {...line} />)}
      <path d="M33,46 C47,46 53,58 53,73 Q53,79 45,79 L21,79 Q13,79 13,73 C13,58 19,46 33,46 Z" fill={coat} {...line} />
      <rect x="14" y="66" width="38" height="6" fill="#2f2a2a" {...line} />
      <rect x="28.5" y="65" width="9" height="8" rx="1.5" fill="#f4c542" {...line} />
      <ellipse cx="15" cy="63" rx="5" ry="9" fill={coat} {...line} transform="rotate(20 15 63)" />
      <ellipse cx="51" cy="63" rx="5" ry="9" fill={coat} {...line} transform="rotate(-20 51 63)" />
      {[12, 54].map((cx) => <circle key={cx} cx={cx} cy="70" r="3.8" fill={MITT[tint]} {...line} />)}

      {/* Grün, damit er sich vom Mantel abhebt; hinter dem Bart, deshalb breiter als dieser */}
      <PetScarf x={16} y={47.5} width={34} knotCx={43.5} knotCy={54} small color="#2f8f5b" shade="#1f6b43" />

      <circle cx="33" cy="35" r="15" fill={SKIN[tint]} {...line} />
      <path d="M18.5,36 C16,50 24,57 33,57 C42,57 50,50 47.5,36 C43,43 38,41 33,42 C28,41 23,43 18.5,36 Z" fill={beard} {...line} />
      <circle cx="33" cy="39" r="2.8" fill="#eeaa9c" {...line} />
      <ellipse cx="28" cy="43" rx="5.5" ry="2.6" fill={beard} {...line} transform="rotate(-8 28 43)" />
      <ellipse cx="38" cy="43" rx="5.5" ry="2.6" fill={beard} {...line} transform="rotate(8 38 43)" />
      {bare && <>
        <path d="M17,26 C19,10 34,4 46,10 C52,13 55,19 55,25 L49,24 C47,19 45,18 43,18 L49,26 Z" fill={coat} {...line} />
        <rect x="16" y="23" width="34" height="7" rx="3.5" fill={beard} {...line} />
        <circle cx="55" cy="27" r="4" fill={beard} {...line} />
      </>}

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={33} eyeDx={6.5} mouthY={46} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={37.5} rx={3} ry={2.2} />
    </PetSvg>
  );
}
