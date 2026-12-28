/**
 * Igel im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: dichter Kranz aus runden Stacheln (Hauptmerkmal),
 * helles Gesicht mit Stirnfransen, Sohlen mit Zehenballen.
 *
 * Schichten (hinten → vorne):
 *   Stacheln → Körper → Ohren → Gesicht → Pfoten
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Wangenrouge
 *   neutral  8–22 °C  runde Augen, entspanntes Lächeln
 *   cold     0–8 °C  besorgte Augen, Schal, Schneeflocken, Zittern
 *   frozen    < 0 °C  X-Augen, Eiszapfen, Schal, starkes Zittern
 */

import { useContext } from 'react';
import { WearContext } from '../../wear';
import type { Shade, AnimalProps } from '../../shared';
import { OUTLINE, eyesOpen } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
  PetFrozenEyes, 
} from '../../petParts';

const SPINES: Record<Shade, string> = {
  blue:   '#4f55a8',
  own:    '#3f2620',
  yellow: '#4a2414',
};

const CREAM: Record<Shade, string> = {
  blue:   '#e0e7ff',
  own:    '#f8e8cc',
  yellow: '#fde3ae',
};

const TAN: Record<Shade, string> = {
  blue:   '#a5b4fc',
  own:    '#b58d78',
  yellow: '#c88a5c',
};

// Stachelkranz: abgerundete Zacken auf einer Ellipse, von links unten über den Kopf nach rechts unten.
// Winkel in Grad, 270 = oben.
const SPINE_PETALS = Array.from({ length: 21 }, (_, i) => {
  const angle = 140 + i * 13;
  const rad = (angle * Math.PI) / 180;
  return { angle, x: 32 + 22 * Math.cos(rad), y: 50 + 23 * Math.sin(rad) };
});

export function HedgehogV2({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Mit Schal rutschen die Pfötchen tiefer, damit er oberhalb von ihnen liegt
  const armY = useContext(WearContext).outfit?.neck === 'scarf' ? 66.5 : 64;
  const spines = SPINES[tint];
  const cream  = CREAM[tint];
  const tan    = TAN[tint];
  // Unter der Kochmütze würden von den Ohren nur Reste hervorschauen
  const chefHat = useContext(WearContext).outfit?.head === 'chef-hat';

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={32} />
      <PetIcicles y={76} />

      {/* ── Stacheln ── */}
      <ellipse cx="32" cy="50" rx="23" ry="24" fill={spines} />
      {SPINE_PETALS.map(({ angle, x, y }) => (
        <ellipse key={angle} cx={x} cy={y} rx="6.5" ry="3" fill={spines} transform={`rotate(${angle} ${x} ${y})`} />
      ))}

      {/* ── Körper und Gesicht (eine Eiform) ── */}
      <path d="M32,31 C44,31 50,43 50,56 C50,69 43,75 32,75 C21,75 14,69 14,56 C14,43 20,31 32,31 Z" fill={cream} stroke={OUTLINE} strokeWidth="1.5" />

      {/* ── Stirnfransen ── */}
      <ellipse cx="28.5" cy="32.5" rx="2.2" ry="4"   fill={spines} transform="rotate(15 28.5 32.5)" />
      <ellipse cx="32"   cy="33.5" rx="2.2" ry="4.8" fill={spines} />
      <ellipse cx="35.5" cy="32.5" rx="2.2" ry="4"   fill={spines} transform="rotate(-15 35.5 32.5)" />

      {/* ── Ohren ── */}
      {!chefHat && <>
        <circle cx="19" cy="33" r="4.5" fill={cream} stroke={OUTLINE} strokeWidth="1" />
        <circle cx="45" cy="33" r="4.5" fill={cream} stroke={OUTLINE} strokeWidth="1" />
        <circle cx="19" cy="33" r="2.2" fill={tan} />
        <circle cx="45" cy="33" r="2.2" fill={tan} />
      </>}

      <PetSnowflakes left={{ x: 6, y: 13 }} right={{ x: 58, y: 16 }} />
      <PetSun />

      {/* ── Schnauze ── */}
      <ellipse cx="32" cy="52.5" rx="7" ry="6.5" fill={tan} />
      <path d="M29.6,49.5 Q32,48.6 34.4,49.5 Q33.6,52.4 32,52.6 Q30.4,52.4 29.6,49.5 Z" fill={OUTLINE} />
      <line x1="32" y1="52.5" x2="32" y2="55" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" />
      {mood === 'neutral' ? (
        <path d="M29.5,54.5 Q32,57 34.5,54.5" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" />
      ) : mood === 'frozen' ? (
        <path d="M29.5,56.5 Q32,54 34.5,56.5" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" />
      ) : null}

      {/* ── Augen ── */}
      {eyesOpen(mood) && blinking && (
        <>
          <line x1="21.5" y1="46" x2="26.5" y2="46" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="37.5" y1="46" x2="42.5" y2="46" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {((eyesOpen(mood) && !blinking)) && (
        <>
          <ellipse cx="24" cy="46" rx="2.4" ry="3" fill={OUTLINE} />
          <ellipse cx="40" cy="46" rx="2.4" ry="3" fill={OUTLINE} />
          <circle cx="23.2" cy="44.8" r="0.9" fill="white" />
          <circle cx="39.2" cy="44.8" r="0.9" fill="white" />
        </>
      )}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 21, t: 43, r: 27, b: 49 }}
        rightBox={{ l: 37, t: 43, r: 43, b: 49 }}
      />

      <PetBlush mood={mood} leftCx={19.5} rightCx={44.5} cy={55} rx={3.5} ry={2.5} />

      {/* Schmaler Schal zwischen Mund und Pfötchen, die dafür etwas tiefer rutschen */}
      <PetScarf x={12.5} y={58.8} width={39} knotCx={49} knotCy={61.5} thin />

      {/* ── Pfötchen auf dem Bauch ── */}
      <ellipse cx="21" cy={armY} rx="5" ry="3" fill={cream} stroke={OUTLINE} strokeWidth="1" transform={`rotate(25 21 ${armY})`} />
      <ellipse cx="43" cy={armY} rx="5" ry="3" fill={cream} stroke={OUTLINE} strokeWidth="1" transform={`rotate(-25 43 ${armY})`} />


      {/* ── Füße mit Sohlen und Zehenballen ── */}
      {[22, 42].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="6" ry="5.5" fill={tan} />
          <ellipse cx={cx} cy="73.5" rx="2.8" ry="2.4" fill={spines} />
          <circle cx={cx - 3.2} cy="70" r="1.2" fill={spines} />
          <circle cx={cx}       cy="68.8" r="1.2" fill={spines} />
          <circle cx={cx + 3.2} cy="70" r="1.2" fill={spines} />
        </g>
      ))}
    </PetSvg>
  );
}
