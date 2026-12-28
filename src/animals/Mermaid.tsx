/**
 * Meerjungfrau im Retro-Stil
 *
 * Erkennungsmerkmale: lange Haare, Seestern im Haar, menschlicher Oberkörper, geschuppter Fischschwanz mit Flosse.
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

const SKIN: Record<Shade, string> = {
  blue:   '#d3e0f7',
  own:    '#f7d0b0',
  yellow: '#f4c29a',
};

const HAIR: Record<Shade, string> = {
  blue:   '#7f93d8',
  own:    '#e2603f',
  yellow: '#ea6a2c',
};

const TAIL: Record<Shade, string> = {
  blue:   '#8db8ee',
  own:    '#27b3a2',
  yellow: '#1fb89a',
};

const FIN: Record<Shade, string> = {
  blue:   '#c6dcfa',
  own:    '#7fd8c6',
  yellow: '#8be0bd',
};

const TOP: Record<Shade, string> = {
  blue:   '#a9b6ee',
  own:    '#9b7fd4',
  yellow: '#b277d0',
};

export function Mermaid({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwindet der Seestern
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const skin = SKIN[tint];
  const hair = HAIR[tint];
  const tail = TAIL[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Lange Haare hinter dem Körper ── */}
      <path d="M33,10 C18,10 14,22 15,34 C16,44 8,50 11,60 C15,57 17,60 20,63 C22,57 27,58 28,52 L38,52 C39,58 44,57 46,63 C49,60 51,57 55,60 C58,50 50,44 51,34 C52,22 48,10 33,10 Z" fill={hair} {...line} />

      {/* ── Fischschwanz mit Flosse ── */}
      <path d="M55,70 C55,63 59,58 65,57 C63,62 63,66 65,68 C68,70 69,74 68,79 C63,75 58,75 55,70 Z" fill={FIN[tint]} {...line} />
      <path d="M25,58 C22,68 27,77 39,77 C48,77 55,75 57,70 L54,68 C50,69 46,67 43,64 C42,62 41,60 41,58 Z" fill={tail} {...line} />
      <path d="M27,64 Q30,67 33,64 Q36,67 39,64 M29,70 Q32,73 35,70 Q38,73 41,70 M44,72 Q46,74 49,72" {...line} strokeWidth="0.9" opacity="0.5" />
      <path d="M25,57 Q33,62 41,57" stroke={FIN[tint]} strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* ── Arme ── */}
      {[{ x: 22.5, a: 24 }, { x: 43.5, a: -24 }].map(({ x, a }) => (
        <ellipse key={x} cx={x} cy="53.5" rx="3.2" ry="8" fill={skin} {...line} transform={`rotate(${a} ${x} 53.5)`} />
      ))}

      {/* ── Oberkörper mit Oberteil ── */}
      <path d="M28,43 C25,48 25,53 25,57 Q33,61 41,57 C41,53 41,48 38,43 Z" fill={skin} {...line} />
      <path d="M26,49 Q33,46.5 40,49 L41,57 Q33,61 25,57 Z" fill={TOP[tint]} {...line} strokeWidth="1.2" />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={22} y={43} width={22} knotCx={41} knotCy={49} small />

      {/* ── Gesicht ── */}
      <ellipse cx="33" cy="30" rx="14.5" ry="15" fill={skin} {...line} />

      {/* ── Pony und Seestern ── */}
      <path d="M18.5,31 C16,18 24,13 33,13 C43,13 50,19 47.5,31 C45,27 43,24 42,21 C38,25 29,27 23,25 C21,26 19.5,28 18.5,31 Z" fill={hair} {...line} />
      {!hatted && <path d="M45,13 L46.6,17.2 L51,17.4 L47.6,20.2 L48.8,24.5 L45,22 L41.2,24.5 L42.4,20.2 L39,17.4 L43.4,17.2 Z" fill="#fbbf24" {...line} strokeWidth="1.1" />}

      <PetSnowflakes left={{ x: 4, y: 12 }} right={{ x: 61, y: 10 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={31.5} eyeDx={6.5} mouthY={38.5} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={37} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
