/**
 * Ente im Retro-Stil
 *
 * Erkennungsmerkmale: gelbes Gefieder, breiter flacher Schnabel, Flügel nach außen, Schwimmfüße, Federlocke.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, line } from './v2/shared';

const FEATHER: Record<Look, string> = {
  frozen:  '#d3e3fa',
  cold:    '#efe2a0',
  neutral: '#ffe066',
  warm:    '#ffd84a',
};

const WING: Record<Look, string> = {
  frozen:  '#b9d0f3',
  cold:    '#ded086',
  neutral: '#fbcf3c',
  warm:    '#f8c32a',
};

const BILL: Record<Look, string> = {
  frozen:  '#b6c4ea',
  cold:    '#d9965c',
  neutral: '#f7891f',
  warm:    '#fb7d12',
};

export function Duck({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const feather = FEATHER[mood];
  const wing = WING[mood];
  const bill = BILL[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanzfedern ── */}
      <path d="M46,62 C52,60 56,56 60,52 C61,60 58,68 50,70 Z" fill={wing} {...line} />

      {/* ── Flügel nach außen ── */}
      <path d="M20,49 C11,48 2,56 2,63 C2,69 13,69 22,60 Z M46,49 C55,48 64,56 64,63 C64,69 53,69 44,60 Z" fill={wing} {...line} />

      {/* ── Runder Körper ── */}
      <path d="M33,42 C47,42 53,54 52,64 C51,73 43,75 33,75 C23,75 15,73 14,64 C13,54 19,42 33,42 Z" fill={feather} {...line} />

      {/* ── Schwimmfüße ── */}
      {[24, 42].map((x) => (
        <path
          key={x}
          d={`M${x - 2},73 L${x + 2},73 L${x + 7},79.5 Q${x + 4},78.5 ${x + 3},80 Q${x},78 ${x - 3},80 Q${x - 4},78.5 ${x - 7},79.5 Z`}
          fill={bill}
          {...line}
          strokeWidth="1.3"
        />
      ))}

      {/* ── Federlocke ── */}
      <path d="M30,15 C28,9 31,5 36,5 C34,7 34,9 37,9 C40,9 41,8 42,7 C42,11 39,14 36,15 Z" fill={feather} {...line} />

      {/* ── Kopf ── */}
      <ellipse cx="33" cy="30" rx="16.5" ry="16" fill={feather} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 14 }} right={{ x: 62, y: 16 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={6} y={32} />

      <Face mood={mood} blinking={blinking} eyeY={27} eyeDx={7.5} mouthY={38} mouth={false} />

      {/* ── Breiter Schnabel ── */}
      <path d="M22,37 C23,33.5 29,33 33,33 C37,33 43,33.5 44,37 C43,42 38,43.5 33,43.5 C28,43.5 23,42 22,37 Z" fill={bill} {...line} strokeWidth="1.3" />
      <path d="M22.5,37.5 Q33,40.5 43.5,37.5" {...line} strokeWidth="1" />
      {[30, 36].map((cx) => <circle key={cx} cx={cx} cy="35.5" r="0.8" fill={OUTLINE} />)}

      <PetBlush mood={mood} leftCx={20.5} rightCx={45.5} cy={33.5} rx={2.8} ry={2.1} />
      <PetScarf mood={mood} x={20} y={43.5} width={26} knotCx={43} knotCy={49.5} small />
    </PetSvg>
  );
}
