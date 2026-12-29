/**
 * Tannenbaum im Retro-Stil
 *
 * Erkennungsmerkmale: drei Astreihen, bunte Kugeln, Stern an der Spitze, roter Topf.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const LOW: Record<Shade, string> = { own: '#2f8f5b', blue: '#3f6f9f', yellow: '#7f9a2a' };
const MID: Record<Shade, string> = { own: '#35a066', blue: '#4a80b4', yellow: '#93ad30' };
const TOP: Record<Shade, string> = { own: '#3fae72', blue: '#5a92c8', yellow: '#a7c038' };

export function ChristmasTree({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter einer Kopfbedeckung verschwindet der Stern
  const bare = useContext(WearContext).outfit?.head === undefined;
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      <rect x="27" y="72" width="12" height="9" fill="#7a5236" {...line} />
      <path d="M21,79 H45 L42,85 H24 Z" fill="#d63a3a" {...line} />
      <path d="M33,48 C40,56 48,62 56,69 Q49,72 45,71 Q50,75 53,75 Q33,82 13,75 Q16,75 21,71 Q17,72 10,69 C18,62 26,56 33,48 Z" fill={LOW[tint]} {...line} />
      <path d="M33,29 C39,38 46,45 52,52 Q45,56 41,54 L48,60 Q33,67 18,60 L25,54 Q21,56 14,52 C20,45 27,38 33,29 Z" fill={MID[tint]} {...line} />
      <path d="M33,12 C38,21 43,28 48,37 Q33,45 18,37 C23,28 28,21 33,12 Z" fill={TOP[tint]} {...line} />
      {([[24, 36, '#d63a3a'], [42, 32, '#60a5fa'], [20, 68, '#fbbf24'], [45, 68, '#d63a3a'], [33, 72, '#60a5fa']] as const).map(([cx, cy, fill]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill={fill} {...line} />
      ))}
      {bare && <path d="M33,3 L35.6,9 L42,9.6 L37.2,13.8 L38.6,20 L33,16.8 L27.4,20 L28.8,13.8 L24,9.6 L30.4,9 Z" fill="#fbbf24" {...line} />}
      {mood === 'neutral' && [22, 44].map((cx) => <ellipse key={cx} cx={cx} cy="56" rx="3" ry="2" fill="#f472b6" opacity="0.35" />)}

      <PetScarf x={12} y={62} width={42} knotCx={47} knotCy={67} small />

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={51} eyeDx={7} mouthY={57} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={56} rx={3} ry={2.2} />
    </PetSvg>
  );
}
