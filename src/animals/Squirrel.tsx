/**
 * Eichhörnchen im Retro-Stil
 *
 * Erkennungsmerkmale: großer buschiger Schweif, Pinselohren, Eichel in den Pfoten.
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

const FUR: Record<Shade, string> = {
  blue:   '#a3b6e0',
  own:    '#cc6f2e',
  yellow: '#d86e27',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#fbe6c6',
  yellow: '#ffe2b8',
};

export function Squirrel({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden die Ohren, sonst ragen sie daneben heraus
  const { head: headwear, hand } = useContext(WearContext).outfit ?? {};
  const hatted = isHatted(headwear);
  // Mit Mikrofon oder Schirm in der Hand legt es die Eichel weg
  const busy = hand !== undefined;
  const fur = FUR[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Buschiger Schweif ── */}
      <path d="M42,74 C58,78 68,66 66,52 C65,44 58,42 60,34 C61,29 66,29 68,32 C68,22 56,19 50,28 C44,37 52,46 50,56 C49,62 44,64 40,66 Z" fill={fur} {...line} />
      <path d="M48,71 C58,70 62,62 60,52 C58,44 52,40 55,31 C50,36 53,45 55,52 C57,62 54,68 48,71 Z" fill={light} opacity="0.8" />

      {/* ── Pinselohren ── */}
      {!hatted && <>
        <path d="M20,24 C16,18 16,12 18,8 C23,10 27,14 28,19 Z M46,24 C50,18 50,12 48,8 C43,10 39,14 38,19 Z" fill={fur} {...line} />
        <path d="M18,8 L15,3 M18,8 L18,2 M48,8 L51,3 M48,8 L48,2" {...line} />
      </>}

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M28,46 C20,48 17,56 17,64 C17,70 19,73 22,74 L44,74 C47,73 49,70 49,64 C49,56 46,48 38,46 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63" rx="9" ry="10" fill={light} />

      {/* ── Hinterpfoten ── */}
      {[20.5, 45.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="74" rx="7.5" ry="4.2" fill={fur} {...line} />
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={20} y={44.5} width={26} knotCx={43} knotCy={50.5} small />

      {/* ── Eichel in den Pfoten, vor dem Schal ── */}
      <g transform="translate(0 -2.5)">
        {!busy && (
          <>
            <path d="M28,59 C28,66 30,70 33,71 C36,70 38,66 38,59 Z" fill="#c98a45" {...line} strokeWidth="1.2" />
            <path d="M26.5,59 C27,54 39,54 39.5,59 Z M33,55 L34,52" fill="#8a5a32" {...line} strokeWidth="1.2" />
          </>
        )}
        {[26.5, 39.5].map((cx) => (
          <ellipse key={cx} cx={cx} cy="62" rx="3.6" ry="3" fill={fur} {...line} />
        ))}
      </g>

      {/* ── Kopf mit hellen Wangen ── */}
      <path d="M33,16 C44,16 50,23 50,32 C50,42 42,48 33,48 C24,48 16,42 16,32 C16,23 22,16 33,16 Z" fill={fur} {...line} />
      <path d="M33,31 C36,27 45,29 45,36 C45,43 39,46 33,46 C27,46 21,43 21,36 C21,29 30,27 33,31 Z" fill={light} />
      <ellipse cx="33" cy="34.5" rx="2.2" ry="1.6" fill={OUTLINE} />

      <PetSnowflakes left={{ x: 3, y: 18 }} right={{ x: 62, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={28.5} eyeDx={8} mouthY={39} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={35.5} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
