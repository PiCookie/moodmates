/**
 * Orca im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: schwarz mit weißen Augenflecken und weißem Bauch, hohe Rückenflosse.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../../shared';
import { WearContext } from '../../wear';
import {
  PetSvg, PetShadow, PetIcicles, PetSun, PetSnowflakes, PetWrapScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#7f9bd8',
  own:    '#2c3750',
  yellow: '#323a52',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fbfaf6',
  yellow: '#fff8ee',
};

export function KillerWhaleV2({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];

  // Unter einer Kopfbedeckung bleibt die Fontäne weg, sie ragte sonst darüber hinaus
  const covered = useContext(WearContext).outfit?.head !== undefined;

  // Die Brustflosse greift um den Schirmstiel, deshalb liegt sie dann noch einmal darüber
  const holding = useContext(WearContext).outfit?.hand === 'umbrella';
  const flipper = <path d="M33,57 C34,66 40,73 49,73 C47,67 45,62 44,56" fill={fur} {...line} />;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overWear={holding && flipper}>
      <PetShadow cx={33} />
      <PetIcicles y={66} />

      {/* ── Hohe Rückenflosse ── */}
      <path d="M27,30 C30,17 37,10 47,8 C44,16 43,26 47,35 Z" fill={fur} {...line} />

      {/* ── Wasserfontäne ── */}
      {warm && !covered && (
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
        <ellipse key={cx} cx={cx} cy="38" rx="6" ry="6.2" fill={light} />
      ))}

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 59, y: 9 }} />
      <PetSun cx={62} cy={9} />
      <g transform="translate(-10 0)">
        <Face mood={mood} blinking={blinking} eyeY={38} eyeDx={7.5} mouthY={50} />
      </g>
      <PetBlush mood={mood} leftCx={11.5} rightCx={34.5} cy={48} rx={3} ry={2.2} />
      <PetWrapScarf
        band="M37,27.5 C48,35 52,53 40,65"
        tail="M48,46 C54,47 57,52 56.5,59"
        fringe="M54,60.5 L52.5,64.5 M56.5,61.5 L56.5,66 M59,60.5 L60.5,64.5"
      />
      {/* Brustflosse zuletzt, damit sie über dem Schal liegt */}
      {flipper}
    </PetSvg>
  );
}
