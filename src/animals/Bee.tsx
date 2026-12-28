/**
 * Biene im Retro-Stil
 *
 * Erkennungsmerkmale: gestreifter Hinterleib mit Stachel, durchsichtige Flügel, Fühler.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

const YELLOW: Record<Shade, string> = {
  blue:   '#cfe0f7',
  own:    '#ffd23f',
  yellow: '#ffc41f',
};

const STRIPE: Record<Shade, string> = {
  blue:   '#5d74a8',
  own:    '#3d2b25',
  yellow: '#4a2f22',
};

const WING: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#dff2fb',
  yellow: '#e6f6f8',
};

export function Bee({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Fühler, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const yellow = YELLOW[tint];
  const stripe = STRIPE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Flügel ── */}
      {[{ x: 11, a: -55 }, { x: 55, a: 55 }].map(({ x, a }) => (
        <ellipse key={x} cx={x} cy="44" rx="8.5" ry="13.5" fill={WING[tint]} {...line} transform={`rotate(${a} ${x} 44)`} />
      ))}
      <path d="M8,42 L17,48 M58,42 L49,48" {...line} strokeWidth="0.9" opacity="0.4" />

      {/* ── Beinchen mit Füßen (hinter dem Hinterleib) ── */}
      {[{ x: 24, dir: -1 }, { x: 42, dir: 1 }].map(({ x, dir }) => (
        <g key={x}>
          <path d={`M${x},71 L${x + dir * 2},78`} stroke={stripe} strokeWidth="4" strokeLinecap="round" />
          <ellipse cx={x + dir * 3.6} cy="79" rx="4.6" ry="2.8" fill={stripe} {...line} />
        </g>
      ))}

      {/* ── Stachel und gestreifter Hinterleib ── */}
      <path d="M29.5,73 L33,81 L36.5,73 Z" fill={stripe} {...line} strokeWidth="1.2" />
      <ellipse cx="33" cy="61" rx="16" ry="15" fill={yellow} {...line} />
      <path d="M18.5,55 Q33,61 47.5,55 L49,61 Q33,68 17,61 Z M20,69 Q33,74 46,69 C42,74 38,76 33,76 C28,76 24,74 20,69 Z" fill={stripe} />

      {/* ── Ärmchen, nach außen gestreckt ── */}
      {[{ x: 19, dir: -1 }, { x: 47, dir: 1 }].map(({ x, dir }) => (
        <g key={x}>
          <path d={`M${x},57 Q${x + dir * 6},58 ${x + dir * 10},63`} stroke={stripe} strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx={x + dir * 10.5} cy="63.5" r="3.2" fill={stripe} {...line} />
        </g>
      ))}

      {/* ── Fühler ── */}
      {!hatted && <>
        <path d="M27,17 C26,10 22,7 18,7 M39,17 C40,10 44,7 48,7" {...line} />
        {[18, 48].map((cx) => <circle key={cx} cx={cx} cy="7" r="2.8" fill={stripe} {...line} />)}
      </>}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={19} y={45} width={28} knotCx={44} knotCy={51} small />

      {/* ── Kopf ── */}
      <ellipse cx="33" cy="31" rx="17.5" ry="16" fill={yellow} {...line} />
      <path d="M29,15.6 Q33,21 37,15.6 Q33,14.4 29,15.6 Z" fill={OUTLINE} />

      <PetSnowflakes left={{ x: 3, y: 16 }} right={{ x: 62, y: 18 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={30} eyeDx={7.5} mouthY={38} />
      <PetBlush mood={mood} leftCx={21.5} rightCx={44.5} cy={37} rx={3} ry={2.2} />
    </PetSvg>
  );
}
