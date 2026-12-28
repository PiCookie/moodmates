/**
 * Wombat im Retro-Stil
 *
 * Erkennungsmerkmale: kompakter, kräftiger Körper, breiter flacher Kopf mit kleinen Ohren an den Seiten,
 * große nackte Nase, Arme auf dem Bauch mit kräftigen Krallen.
 */

import { useContext } from 'react';
import type { Shade, AnimalProps } from '../shared';
import { WearContext } from '../wear';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, IVORY, line } from './v2/shared';

const FUR: Record<Shade, string> = {
  blue:   '#c3d3ea',
  own:    '#8f7c6a',
  yellow: '#9a7f63',
};

const LIGHT: Record<Shade, string> = {
  blue:   '#eaf2fd',
  own:    '#cbb9a4',
  yellow: '#d6bf9f',
};

const DARK: Record<Shade, string> = {
  blue:   '#9fbbe6',
  own:    '#6f5d4d',
  yellow: '#7a6046',
};

export function Wombat({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur = FUR[tint];
  const light = LIGHT[tint];
  const dark = DARK[tint];
  // Unter der Kochmütze würden von den Ohren nur Reste hervorschauen
  const chefHat = useContext(WearContext).outfit?.head === 'chef-hat';
  
  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Kleine Ohren oben an den Kopfecken ── */}
      {!chefHat && [17.5, 48.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="21.5" r="4.6" fill={fur} {...line} />
          <circle cx={cx} cy="22" r="2.2" fill={dark} />
        </g>
      ))}

      {/* ── Breiter, kräftiger Körper ── */}
      <path d="M33,38 C48,38 56,49 56,62 C56,72 51,75 44,75 L22,75 C15,75 10,72 10,62 C10,49 18,38 33,38 Z" fill={fur} {...line} />
      <ellipse cx="33" cy="63.5" rx="12.5" ry="9.5" fill={light} />

      {/* ── Hinterbeine mit Sohlen ── */}
      {[15, 51].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="8" ry="6.8" fill={fur} {...line} />
          <ellipse cx={cx} cy="71.6" rx="4.4" ry="3.4" fill={light} />
          {[-3.6, 0, 3.6].map((dx) => (
            <circle key={dx} cx={cx + dx} cy={dx === 0 ? 65.9 : 66.8} r="1.4" fill={light} />
          ))}
        </g>
      ))}

      {/* ── Arme auf dem Bauch mit kräftigen Krallen ── */}
      <ellipse cx="24" cy="61" rx="4.8" ry="8" fill={fur} {...line} transform="rotate(-28 24 61)" />
      <ellipse cx="42" cy="61" rx="4.8" ry="8" fill={fur} {...line} transform="rotate(28 42 61)" />
      {[{ cx: 24, angle: -28 }, { cx: 42, angle: 28 }].map(({ cx, angle }) => (
        <g key={cx} transform={`rotate(${angle} ${cx} 61)`}>
          {[-2.3, 0, 2.3].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy={dx === 0 ? 66.7 : 66} rx="0.95" ry="1.6" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={13} y={41.5} width={40} knotCx={50} knotCy={47.5} />

      {/* ── Breiter, flacher Kopf ── */}
      <path d="M33,19.5 C46,19.5 54,24 54,32 C54,41 46,45.5 33,45.5 C20,45.5 12,41 12,32 C12,24 20,19.5 33,19.5 Z" fill={fur} {...line} />

      {/* ── Große, nackte Nase ── */}
      <g transform="translate(33 33.5) scale(0.92) translate(-33 -35)">
        <path d="M33,29.5 C41,29.5 44.5,31.5 44,35 C43.5,38.5 38.5,40 33,40 C27.5,40 22.5,38.5 22,35 C21.5,31.5 25,29.5 33,29.5 Z" fill={OUTLINE} />
        <ellipse cx="29" cy="32.4" rx="3.6" ry="1" fill="white" opacity="0.3" />
      </g>

      <PetSnowflakes left={{ x: 3, y: 16 }} right={{ x: 62, y: 18 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={26.5} eyeDx={11} mouthY={40.4} />
      <PetBlush mood={mood} leftCx={17.5} rightCx={48.5} cy={36} rx={3.2} ry={2.4} />
    </PetSvg>
  );
}
