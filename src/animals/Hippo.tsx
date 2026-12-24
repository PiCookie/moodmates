/**
 * Nilpferd im Retro-Stil
 *
 * Erkennungsmerkmale: Riesige breite Schnauze (Hauptmerkmal), runder Körper,
 * winzige Augen hoch am Kopf, kleine runde Ohren oben auf dem Kopf.
 * Warm: weit aufgerissenes Maul mit sichtbaren Zähnen.
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  offenes Maul mit Zähnen + Wangenrouge
 *   neutral  8–22 °C  runde Augen, geschlossenes Maul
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

const NILPFERD_FUR: Record<Shade, string> = {
  blue:   '#bfdbfe',
  own:    '#94a3b8',
  yellow: '#7c8fa0',
};

const NILPFERD_MUZZLE: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#b4bec8',
  yellow: '#a8b8c4',
};

export function Hippo({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = NILPFERD_FUR[tint];
  const muzzle = NILPFERD_MUZZLE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={32} />
      <PetIcicles y={73} />

      {/* ── Körper (rund, ähnlich Elefant) ── */}
      <ellipse cx="32" cy="66" rx="15" ry="13" fill={fur} stroke={OUTLINE} strokeWidth="1.5" />

      {/* ── Arme (vor Körper) ── */}
      <ellipse cx="15" cy="64" rx="5" ry="7" fill={fur} stroke={OUTLINE} strokeWidth="1.5" transform="rotate(-10 15 64)" />
      <ellipse cx="49" cy="64" rx="5" ry="7" fill={fur} stroke={OUTLINE} strokeWidth="1.5" transform="rotate(10 49 64)" />

      {/* ── Füße ── */}
      <ellipse cx="22" cy="77" rx="9"  ry="3.5" fill={fur} stroke={OUTLINE} strokeWidth="1" />
      <ellipse cx="42" cy="77" rx="9"  ry="3.5" fill={fur} stroke={OUTLINE} strokeWidth="1" />

      {/* ── Ohren oben auf dem Kopf (hinter Kopf) ── */}
      <circle cx="19" cy="22" r="6.5" fill={fur}       stroke={OUTLINE} strokeWidth="1.5" />
      <circle cx="45" cy="22" r="6.5" fill={fur}       stroke={OUTLINE} strokeWidth="1.5" />
      <circle cx="19" cy="22" r="3.5" fill="#fca5a5" />
      <circle cx="45" cy="22" r="3.5" fill="#fca5a5" />

      {/* ── Kopf (breite ovale Form) ── */}
      <ellipse cx="32" cy="36" rx="17" ry="15" fill={fur} stroke={OUTLINE} strokeWidth="1.5" />

      {/* ── Riesige Schnauze (Hauptmerkmal) ── */}
      <ellipse cx="32" cy="52" rx="14" ry="9" fill={muzzle} stroke={OUTLINE} strokeWidth="1.5" />

      <PetSnowflakes left={{ x: 4, y: 16 }} right={{ x: 61, y: 16 }} />
      <PetSun />

      {/* ── Augen (klein, hoch oben) ── */}
      {eyesOpen(mood) && (blinking ? (
        <>
          <line x1="21" y1="29" x2="27" y2="29" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="37" y1="29" x2="43" y2="29" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="24" cy="29" r="3" fill={OUTLINE} />
          <circle cx="40" cy="29" r="3" fill={OUTLINE} />
          <circle cx="22.9" cy="27.9" r="1.1" fill="white" opacity="0.65" />
          <circle cx="38.9" cy="27.9" r="1.1" fill="white" opacity="0.65" />
        </>
      ))}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 20, t: 24, r: 28, b: 34 }}
        rightBox={{ l: 36, t: 24, r: 44, b: 34 }}
      />

      {/* ── Nasenlöcher oben auf der Schnauze ── */}
      <ellipse cx="27" cy="48" rx="2.5" ry="1.5" fill={OUTLINE} opacity="0.4" />
      <ellipse cx="37" cy="48" rx="2.5" ry="1.5" fill={OUTLINE} opacity="0.4" />

      <PetBlush mood={mood} leftCx={14} rightCx={50} cy={44} rx={5} ry={3} />

      {/* ── Mund ── */}
      {mood === 'neutral' && (
        <path d="M26,54 Q32,58 38,54" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}
      {mood === 'neutral' && warm && (
        <>
          {/* Weit aufgerissenes Maul */}
          <path d="M22,54 Q32,64 42,54" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
          {/* Zähne */}
          <rect x="25" y="54" width="7" height="5" rx="2" fill="white" />
          <rect x="34" y="54" width="7" height="5" rx="2" fill="white" />
          <rect x="25" y="54" width="7" height="5" rx="2" stroke={OUTLINE} strokeWidth="0.8" fill="none" />
          <rect x="34" y="54" width="7" height="5" rx="2" stroke={OUTLINE} strokeWidth="0.8" fill="none" />
        </>
      )}
      {mood === 'frozen' && (
        <path d="M24,55 Q27,51 30,55 Q33,51 36,55 Q39,51 42,55" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}

      <PetScarf x={11} y={58} width={42} knotCx={52} knotCy={63} />
    </PetSvg>
  );
}
