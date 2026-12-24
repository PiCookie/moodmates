/**
 * Elefant im Retro-Stil
 *
 * Erkennungsmerkmale: Langer Rüssel (Hauptmerkmal), große Fächerohren,
 * Stoßzähne (neutral/warm), mood-tinted Grautöne.
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Wangenrouge + Stoßzähne
 *   neutral  8–22 °C  runde Augen, Stoßzähne, entspanntes Lächeln
 *   cold     0–8 °C  besorgte Augen, Schal, Schneeflocken, Zittern
 *   frozen    < 0 °C  X-Augen, Eiszapfen, Schal, starkes Zittern
 */

import type { Shade, AnimalProps } from '../shared';
import { OUTLINE, eyesOpen } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
  PetFrozenEyes, 
} from '../petParts';

const ELEFANT_FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#94a3b8',
  yellow: '#a8a29e',
};

const ELEFANT_EAR_INNER: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#b4bec8',
  yellow: '#c4b5a5',
};

export function Elephant({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur   = ELEFANT_FUR[tint];
  const earInner = ELEFANT_EAR_INNER[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={32} />
      <PetIcicles y={74} />

      {/* ── Schwanz ── */}
      <path d="M44,62 Q53,56 51,48" stroke={OUTLINE} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M44,62 Q53,56 51,48" stroke={fur}     strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* ── Körper — cy=61 damit Oberkante (y=48) 2px in Kopf hineinragt ── */}
      <ellipse cx="32" cy="61" rx="14" ry="13" fill={fur} stroke={OUTLINE} strokeWidth="1.5" />

      {/* ── Arme/Beine (vor Körper) ── */}
      <ellipse cx="14" cy="63" rx="5" ry="7" fill={fur} stroke={OUTLINE} strokeWidth="1.5" transform="rotate(-8 14 63)" />
      <ellipse cx="50" cy="63" rx="5" ry="7" fill={fur} stroke={OUTLINE} strokeWidth="1.5" transform="rotate(8 50 63)" />

      {/* ── Füße ── */}
      <ellipse cx="22" cy="75" rx="9"  ry="3.5" fill={fur} stroke={OUTLINE} strokeWidth="1" />
      <ellipse cx="42" cy="75" rx="9"  ry="3.5" fill={fur} stroke={OUTLINE} strokeWidth="1" />

      {/* ── Ohren (hinter Kopf, großes Fächer) ── */}
      <ellipse cx="12" cy="34" rx="11" ry="14" fill={fur}      stroke={OUTLINE} strokeWidth="1.5" />
      <ellipse cx="54" cy="34" rx="11" ry="14" fill={fur}      stroke={OUTLINE} strokeWidth="1.5" />
      <ellipse cx="12" cy="34" rx="7"  ry="9"  fill={earInner} />
      <ellipse cx="54" cy="34" rx="7"  ry="9"  fill={earInner} />

      {/* ── Kopf (überdeckt Ohransatz) ── */}
      <circle cx="32" cy="35" r="15" fill={fur} stroke={OUTLINE} strokeWidth="1.5" />

      {/* ── Schal ── */}
      <PetScarf x={11} y={50} width={42} knotCx={52} knotCy={55} />

      {/* ── Stoßzähne (neutral + warm) — vor dem Rüssel, damit Rüssel sie überdeckt ── */}
      {mood === 'neutral' && (
        <>
          {/* Kubische Bézierkurve: Bogen nach außen, Spitze dreht nach innen */}
          <path d="M29,45 C19,51 17,58 25,62" stroke="#f5efe0" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M35,45 C45,51 47,58 39,62" stroke="#f5efe0" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* ── Rüssel (Hauptmerkmal) — Outline zuerst (breit), dann Füllfarbe drüber (schmal) ── */}
      <path d="M32,40 Q18,54 20,68" stroke={OUTLINE} strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d="M32,40 Q18,54 20,68" stroke={fur}     strokeWidth="9"  strokeLinecap="round" fill="none" />
      {/* Nur den allerobersten Ansatz abdecken (r=9 ≈ 60 % des Kopfradius),
          damit die Kontur ab ca. y=44 sichtbar wird */}
      <circle cx="32" cy="35" r="9" fill={fur} />
      {/* Nüstern am Rüsselende — zwei kleine Ellipsen kurz vor der Spitze */}
      <ellipse cx="18.5" cy="67" rx="1.5" ry="1" fill={OUTLINE} opacity="0.5" />
      <ellipse cx="21.5" cy="67" rx="1.5" ry="1" fill={OUTLINE} opacity="0.5" />

      <PetSnowflakes left={{ x: 4, y: 18 }} right={{ x: 61, y: 18 }} />
      <PetSun />

      {/* ── Augen ── */}
      {eyesOpen(mood) && (blinking ? (
        <>
          <line x1="23" y1="30" x2="30" y2="30" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="34" y1="30" x2="41" y2="30" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="26.5" cy="30" r="3.5" fill={OUTLINE} />
          <circle cx="37.5" cy="30" r="3.5" fill={OUTLINE} />
          <circle cx="25.3" cy="28.8" r="1.2" fill="white" opacity="0.65" />
          <circle cx="36.3" cy="28.8" r="1.2" fill="white" opacity="0.65" />
        </>
      ))}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 22, t: 25, r: 31, b: 35 }}
        rightBox={{ l: 33, t: 25, r: 42, b: 35 }}
      />

      <PetBlush mood={mood} leftCx={18} rightCx={46} cy={42} rx={5} ry={3} />
    </PetSvg>
  );
}
