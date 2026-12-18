/**
 * Orca im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: schwarz mit weißen Augenflecken und weißem Bauch, hohe Rückenflosse.
 */

import type { Look, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Look, string> = {
  frozen:  '#7f9bd8',
  cold:    '#4f5d75',
  neutral: '#2c3750',
  warm:    '#323a52',
};

const LIGHT: Record<Look, string> = {
  frozen:  '#eff6ff',
  cold:    '#eef1f5',
  neutral: '#fbfaf6',
  warm:    '#fff8ee',
};

export function KillerWhaleV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[mood];
  const light = LIGHT[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={66} />

      {/* ── Hohe Rückenflosse ── */}
      <path d="M27,30 C30,17 37,10 47,8 C44,16 43,26 47,35 Z" fill={fur} {...line} />

      {/* ── Wasserfontäne ── */}
      {mood === 'warm' && (
        <>
          <path d="M27,26 C26,20 22,17 18,20 M27,26 L27,12 M27,26 C28,20 32,17 36,20" {...line} strokeWidth="4.6" />
          <path d="M27,26 C26,20 22,17 18,20 M27,26 L27,12 M27,26 C28,20 32,17 36,20" stroke="#8fd3f4" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {/* ── Schwarzer Körper mit weißem Kinn und Bauch ── */}
      <path d="M6,46 C6,31 17,25 29,25 C40,25 47,34 51,42 C54,42 56,38 55,33 C50,32 46.5,28 47,22 C52,22 56,25 58,28.5 C59,24 62,21 66,21 C66.5,28 64,33 60,35 C62,46 58,58 47,64 C41,68 35,69 28,69 C15,69 6,60 6,46 Z" fill={fur} {...line} />
      <path d="M7,48 C14,45 32,45 38,52 C43,56 49,54 54,48 C52,61 41,68 28,68 C17,68 9,60 7,48 Z" fill={light} />

      {/* ── Weiße Augenflecken ── */}
      {[15.5, 30.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="38" rx={mood === 'warm' ? 8 : 6} ry={mood === 'warm' ? 8 : 6.2} fill={light} />
      ))}

      {/* ── Brustflosse ── */}
      <path d="M33,57 C34,66 40,73 49,73 C47,67 45,62 44,56" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun mood={mood} cx={62} cy={9} />
      <PetSweat isHot={isHot} x={1} y={30} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={38} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <g transform="rotate(105 44 48)">
        <PetScarf mood={mood} x={29} y={43} width={35} knotCx={52} knotCy={43} />
      </g>
    </PetSvg>
  );
}
