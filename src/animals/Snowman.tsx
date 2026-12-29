/**
 * Schneemann im Retro-Stil
 *
 * Erkennungsmerkmale: drei Kugeln, Karottennase, Zweigarme, Zylinder und roter Schal (gehört zur Figur).
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { OUTLINE } from '../shared';

const SNOW: Record<Shade, string> = { own: '#f4f9ff', blue: '#dbeafe', yellow: '#fef9e7' };
const HAT: Record<Shade, string> = { own: '#3f3a46', blue: '#33417a', yellow: '#6b4f1d' };

export function Snowman({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const outfit = useContext(WearContext).outfit;
  // Eine eigene Kopfbedeckung ersetzt den Zylinder; wer ihm einen Schal anzieht, bekommt ein zweites loses Ende
  const bare = outfit?.head === undefined;
  const extra = outfit?.neck === 'scarf';
  const snow = SNOW[tint];
  const tail = 'M40,42 C42,45 42.8,47 43,50.5';
  const fringe = 'M41.5,53 L40.8,55.8 M43,53 L43,56 M44.5,53 L45.2,55.8';
  const round = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  const end = (transform?: string) => (
    <g transform={transform}>
      <path d={fringe} stroke={OUTLINE} strokeWidth="2.6" {...round} />
      <path d={fringe} stroke="#ef4444" strokeWidth="1" {...round} />
      <path d={tail} stroke={OUTLINE} strokeWidth="7.4" {...round} />
      <path d={tail} stroke="#ef4444" strokeWidth="4.6" {...round} />
      <path d={tail} stroke="#dc2626" strokeWidth="1.4" opacity="0.45" {...round} />
    </g>
  );
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      <path d="M25,51 L6,42 M11,44.4 L9,38 M41,51 L60,42 M55,44.4 L57,38" stroke="#7a5236" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="33" cy="68" r="16" fill={snow} {...line} />
      <circle cx="33" cy="48" r="12" fill={snow} {...line} />
      <circle cx="33" cy="29" r="13" fill={snow} {...line} />
      {[55, 63, 71].map((cy) => <circle key={cy} cx="33" cy={cy} r="2" fill={OUTLINE} />)}

      <path d="M21,39 Q33,46 45,39 Q47.5,41.5 45.5,44.5 Q33,52 20.5,44.5 Q18.5,41.5 21,39 Z" fill="#ef4444" {...line} />
      <path d="M21,42.3 Q33,49.5 45,42.3" stroke="#dc2626" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
      {extra && end('translate(66 0) scale(-1 1)')}
      {end()}

      <path d="M33,30 L47,33.5 L33,35 Z" fill="#f97316" {...line} />
      {mood === 'neutral' && <ellipse cx="23.5" cy="32" rx="3" ry="2" fill="#f472b6" opacity="0.35" />}
      {bare && <>
        <rect x="23" y="4" width="20" height="14" rx="2" fill={HAT[tint]} {...line} />
        <rect x="23" y="12" width="20" height="4" fill="#d63a3a" />
        <rect x="17" y="16.5" width="32" height="4" rx="2" fill={HAT[tint]} {...line} />
      </>}

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={26} eyeDx={6} mouthY={37} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={32} rx={3} ry={2.2} />
    </PetSvg>
  );
}
