/**
 * Affe im Retro-Stil
 *
 * Erkennungsmerkmale: große runde Ohren, herzförmiges helles Gesicht, Haarschopf, geringelter Schwanz, Banane.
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
  own:    '#99603c',
  yellow: '#a5633a',
};

const SKIN: Record<Shade, string> = {
  blue:   '#dce8fb',
  own:    '#f6d3ac',
  yellow: '#f7ca9c',
};

const BANANA: Record<Shade, string> = {
  blue:   '#cfe0f7',
  own:    '#ffd83d',
  yellow: '#ffcf24',
};

export function Monkey({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwindet der Haarschopf, sonst ragt er oben heraus
  const { head: headwear, hand } = useContext(WearContext).outfit ?? {};
  const hatted = isHatted(headwear);
  // Die Hände sind frei für Mikrofon oder Schirm, dann legt er die Banane weg
  const busy = hand !== undefined;
  const fur = FUR[tint];
  const skin = SKIN[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Geringelter Schwanz ── */}
      <path d="M44,70 C57,75 64,66 61,58 C58,51 50,54 52,60 C53,63 57,63 57,60" {...line} strokeWidth="6.4" />
      <path d="M44,70 C57,75 64,66 61,58 C58,51 50,54 52,60 C53,63 57,63 57,60" stroke={fur} strokeWidth="3.6" strokeLinecap="round" fill="none" />

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M33,45 C24,45 18,50 16.5,59 C15,66 16,70.5 20,74 L46,74 C50,70.5 51,66 49.5,59 C48,50 42,45 33,45 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="62" rx="8.5" ry="10" fill={skin} />

      {/* ── Füße ── */}
      {[21, 45].map((cx) => (
        <ellipse key={cx} cx={cx} cy="74" rx="7.5" ry="4.2" fill={skin} {...line} />
      ))}

      {/* ── Arme, eine Hand hält die Banane ── */}
      <ellipse cx="23.8" cy="59.5" rx="4" ry="8.5" fill={fur} {...line} transform="rotate(-22 23.8 59.5)" />
      <ellipse cx="42.2" cy="59.5" rx="4" ry="8.5" fill={fur} {...line} transform="rotate(22 42.2 59.5)" />
      <circle cx="27" cy="66" r="3.5" fill={skin} {...line} />
      {!busy && (
        <>
          <path d="M45,52 C46,64 37,72 23,68.5 C31,66.5 37,61 39,51 Z" fill={BANANA[tint]} {...line} strokeWidth="1.3" />
          <path d="M39,51 L41,48.5 L44,49.5 L45,52" fill="#8a5a32" {...line} strokeWidth="1" />
        </>
      )}
      <circle cx="39.5" cy="63" r="3.5" fill={skin} {...line} />

      {/* ── Große Ohren ── */}
      {[13.5, 52.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="31" r="8" fill={fur} {...line} />
          <circle cx={cx} cy="31" r="4.6" fill={skin} />
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={18} y={43.5} width={30} knotCx={45} knotCy={49.5} small />

      {/* ── Kopf mit Haarschopf und herzförmigem Gesicht ── */}
      {!hatted && <path d="M29,14 C29,9 32,7 36,6 C35,9 36,10 39,10 C38,12 37,13 37,15 Z" fill={fur} {...line} />}
      <ellipse cx="33" cy="31" rx="18" ry="17.5" fill={fur} {...line} />
      <path d="M33,23 C36,18 46,19 46,29 C46,33 45,34 45,37 C45,45 39,47 33,47 C27,47 21,45 21,37 C21,34 20,33 20,29 C20,19 30,18 33,23 Z" fill={skin} />
      {[31.5, 34.5].map((cx) => (
        <circle key={cx} cx={cx} cy="36" r="0.9" fill={OUTLINE} />
      ))}

      <PetSnowflakes left={{ x: 4, y: 12 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={29.5} eyeDx={6.8} mouthY={40} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={36} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
