/**
 * Hamster im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: sehr breite Backentaschen, kleine runde Ohren, hält einen Sonnenblumenkern.
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../../petParts';
import { Face, line } from './shared';

const FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#dd9450',
  yellow: '#c98036',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eff6ff',
  own:    '#fff3df',
  yellow: '#ffedc9',
};

const PINK = '#eeaa9c';

export function HamsterV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Sonnenhut und Kochmütze verschwinden die Ohren, sonst ragen sie neben ihm heraus
  const { head, hand } = useContext(WearContext).outfit ?? {};
  const hatted = head === 'hat' || head === 'chef-hat';
  // Mit Mikrofon oder Schirm in der Hand legt er den Kern weg
  const busy = hand !== undefined;
  const fur = FUR[tint];
  const light = LIGHT[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Ohren ── */}
      {!hatted && [19, 47].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="24" r="6.5" fill={fur} {...line} />
          <circle cx={cx} cy="24" r="3.2" fill={PINK} />
        </g>
      ))}

      {/* ── Körper mit hellem Bauch ── */}
      <path d="M19,50 C13,58 13,70 20,74 L46,74 C53,70 53,58 47,50 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="64" rx="11" ry="9" fill={light} />

      {/* ── Füßchen ── */}
      {[21, 45].map((cx) => (
        <ellipse key={cx} cx={cx} cy="73.5" rx="6" ry="3.5" fill={PINK} {...line} />
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={12} y={52} width={42} knotCx={50} knotCy={58} />

      {/* ── Kopf mit vollen Backentaschen ── */}
      <path d="M33,20 C43,20 49,26 51,34 C58,37 59,49 51,53 C46,56 40,56 33,56 C26,56 20,56 15,53 C7,49 8,37 15,34 C17,26 23,20 33,20 Z" fill={fur} {...line} />
      <path d="M33,29 C35,36 40,39 46,41 C50,45 48,52 33,52 C18,52 16,45 20,41 C26,39 31,36 33,29 Z" fill={light} />
      <ellipse cx="33" cy="41.5" rx="2.6" ry="1.9" fill={PINK} {...line} strokeWidth="1" />
      <path d="M21,44 L10,43 M21,47 L11,49 M45,44 L56,43 M45,47 L55,49" {...line} strokeWidth="0.9" opacity="0.5" />

      {/* ── Sonnenblumenkern in den Pfötchen ── */}
      {!busy && (
        <>
          <path d="M33,57 C37,61 37,66 33,69 C29,66 29,61 33,57 Z" fill="#6b5b4b" {...line} strokeWidth="1.2" />
          <path d="M33,60 L33,66" stroke="#f8f1de" strokeWidth="1" strokeLinecap="round" />
        </>
      )}
      <ellipse cx="27.5" cy="63" rx="4" ry="3" fill={PINK} {...line} strokeWidth="1.2" transform="rotate(20 27.5 63)" />
      <ellipse cx="38.5" cy="63" rx="4" ry="3" fill={PINK} {...line} strokeWidth="1.2" transform="rotate(-20 38.5 63)" />

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 61, y: 20 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={33} eyeDx={9} mouthY={43.5} />
      <PetBlush mood={mood} leftCx={17} rightCx={49} cy={41} rx={4} ry={2.8} />
    </PetSvg>
  );
}
