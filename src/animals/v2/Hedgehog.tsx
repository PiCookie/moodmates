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
 *   warm    ≥ 22 °C  Sonnenbrille + Wangenrouge
 *   neutral  8–22 °C  runde Augen, entspanntes Lächeln
 *   cold     0–8 °C  besorgte Augen, Schal, Schneeflocken, Zittern
 *   frozen    < 0 °C  X-Augen, Eiszapfen, Schal, starkes Zittern
 */

import type { Look, AnimalProps } from '../../shared';
import { OUTLINE } from '../../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
  PetSunglasses, PetFrozenEyes, PetWorriedBrows,
} from '../../petParts';

const SPINES: Record<Look, string> = {
  frozen:  '#4f55a8',
  cold:    '#475569',
  neutral: '#3f2620',
  warm:    '#4a2414',
};

const CREAM: Record<Look, string> = {
  frozen:  '#e0e7ff',
  cold:    '#e8edf3',
  neutral: '#f8e8cc',
  warm:    '#fde3ae',
};

const TAN: Record<Look, string> = {
  frozen:  '#a5b4fc',
  cold:    '#a3adbd',
  neutral: '#b58d78',
  warm:    '#c88a5c',
};

// Stachelkranz: abgerundete Zacken auf einer Ellipse, von links unten über den Kopf nach rechts unten.
// Winkel in Grad, 270 = oben.
const SPINE_PETALS = Array.from({ length: 21 }, (_, i) => {
  const angle = 140 + i * 13;
  const rad = (angle * Math.PI) / 180;
  return { angle, x: 32 + 22 * Math.cos(rad), y: 50 + 23 * Math.sin(rad) };
});

export function HedgehogV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const spines = SPINES[mood];
  const cream  = CREAM[mood];
  const tan    = TAN[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={32} />
      <PetIcicles mood={mood} y={76} />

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
      <circle cx="19" cy="33" r="4.5" fill={cream} stroke={OUTLINE} strokeWidth="1" />
      <circle cx="45" cy="33" r="4.5" fill={cream} stroke={OUTLINE} strokeWidth="1" />
      <circle cx="19" cy="33" r="2.2" fill={tan} />
      <circle cx="45" cy="33" r="2.2" fill={tan} />

      <PetSnowflakes mood={mood} left={{ x: 6, y: 13 }} right={{ x: 58, y: 16 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} y={18} />

      {/* ── Schnauze ── */}
      <ellipse cx="32" cy="52.5" rx="7" ry="6.5" fill={tan} />
      <path d="M29.6,49.5 Q32,48.6 34.4,49.5 Q33.6,52.4 32,52.6 Q30.4,52.4 29.6,49.5 Z" fill={OUTLINE} />
      <line x1="32" y1="52.5" x2="32" y2="55" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" />
      {mood === 'cold' || mood === 'frozen' ? (
        <path d="M29.5,56.5 Q32,54 34.5,56.5" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" />
      ) : (
        <path d="M29.5,54.5 Q32,57 34.5,54.5" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" />
      )}

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="21.5" y1="46" x2="26.5" y2="46" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="37.5" y1="46" x2="42.5" y2="46" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="24" cy="46" rx="2.4" ry="3" fill={OUTLINE} />
          <ellipse cx="40" cy="46" rx="2.4" ry="3" fill={OUTLINE} />
          <circle cx="23.2" cy="44.8" r="0.9" fill="white" />
          <circle cx="39.2" cy="44.8" r="0.9" fill="white" />
        </>
      )}

      {/* ── Sonnenbrille (warm) ── */}
      <PetSunglasses
        mood={mood}
        frame={{ y: 40, w: 13, h: 12, rx: 6 }}
        leftX={17.5} rightX={33.5}
        leftTemple={[17.5, 45, 15, 43.5]}
        rightTemple={[46.5, 45, 49, 43.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 20, y1: 39, x2: 28, y2: 41 }}
        rightBrow={{ x1: 36, y1: 41, x2: 44, y2: 39 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 21, t: 43, r: 27, b: 49 }}
        rightBox={{ l: 37, t: 43, r: 43, b: 49 }}
      />

      <PetBlush mood={mood} leftCx={19.5} rightCx={44.5} cy={55} rx={3.5} ry={2.5} />

      {/* ── Pfötchen auf dem Bauch ── */}
      <ellipse cx="21" cy="64" rx="5" ry="3" fill={cream} stroke={OUTLINE} strokeWidth="1" transform="rotate(25 21 64)" />
      <ellipse cx="43" cy="64" rx="5" ry="3" fill={cream} stroke={OUTLINE} strokeWidth="1" transform="rotate(-25 43 64)" />

      <PetScarf mood={mood} x={14} y={57} width={36} knotCx={46} knotCy={65} />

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
