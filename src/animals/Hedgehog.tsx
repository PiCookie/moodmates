/**
 * Igel im Retro-Stil
 *
 * Erkennungsmerkmale: Stachelrücken als halbkreisförmiges Stachelbündel
 * (Hauptmerkmal), runder Bauch, kleine Ohren, Stupsnase.
 *
 * Schichten (hinten → vorne):
 *   Stacheln → Körper → Kopf → Gesicht
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Wangenrouge
 *   neutral  8–22 °C  runde Augen, entspanntes Lächeln
 *   cold     0–8 °C  besorgte Augen, Schal, Schneeflocken, Zittern
 *   frozen    < 0 °C  X-Augen, Eiszapfen, Schal, starkes Zittern
 */

import { useId } from 'react';
import type { Shade, AnimalProps } from '../shared';
import { OUTLINE, eyesOpen } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
  PetFrozenEyes, 
} from '../petParts';

const IGEL_FUR: Record<Shade, string> = {
  blue:   '#d3dcfe',
  own:    '#c8996a',
  yellow: '#d89c49',
};

const IGEL_BELLY: Record<Shade, string> = {
  blue:   '#e0e7ff',
  own:    '#fef3c7',
  yellow: '#fde68a',
};

const IGEL_HEAD: Record<Shade, string> = {
  blue:   '#d3dcfe', // EULE_FUR #c7d2fe + EULE_BELLY #e0e7ff @ 50%
  own:    '#c8996a', // EULE_FUR #92400e + EULE_BELLY #fef3c7 @ 50%
  yellow: '#d89c49', // EULE_FUR #b45309 + EULE_BELLY #fde68a @ 50%
};

const IGEL_SNOUT: Record<Shade, string> = {
  blue:   '#c7d2fe',
  own:    '#a16207',
  yellow: '#b45309',
};

const SPINE_BASE: Record<Shade, string> = {
  blue:   '#4338ca',
  own:    '#1c1917',
  yellow: '#0c0a09',
};

const SPINE_TIP: Record<Shade, string> = {
  blue:   '#a5b4fc',
  own:    '#a16207',
  yellow: '#92400e',
};

export function Hedgehog({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = IGEL_FUR[tint];
  const belly  = IGEL_BELLY[tint];
  const head   = IGEL_HEAD[tint];
  const snout  = IGEL_SNOUT[tint];
  const spineBase  = SPINE_BASE[tint];
  const spineTip   = SPINE_TIP[tint];
  const clipId = useId();

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={32} />
      <PetIcicles y={77} />

      {/* ── Stacheln (hinter dem Körper) ── */}
      {/* Äußerer Stachel-Halbkreis als Basis */}
      <ellipse cx="32" cy="54" rx="19" ry="16" fill={`url(#${clipId}-spine)`} />
      {/* Einzelne Stachel-Linien, fächerförmig */}
      <line x1="32" y1="38" x2="32" y2="26" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="38" y1="39" x2="40" y2="27" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="43" y1="42" x2="48" y2="31" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="47" y1="47" x2="54" y2="39" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="50" y1="54" x2="58" y2="50" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="26" y1="39" x2="24" y2="27" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="21" y1="42" x2="16" y2="31" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="17" y1="47" x2="10" y2="39" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="14" y1="54" x2="6"  y2="50" stroke={`url(#${clipId}-spine)`} strokeWidth="2.5" strokeLinecap="round" />

      {/* ── Füße ── */}
      <ellipse cx="24" cy="72" rx="7" ry="3" fill={fur} stroke={OUTLINE} strokeWidth="1" />
      <ellipse cx="40" cy="72" rx="7" ry="3" fill={fur} stroke={OUTLINE} strokeWidth="1" />

      {/* ── Körper (runder Bauch, überdeckt untere Stachelhälfte) ── */}
      <ellipse cx="32" cy="60" rx="16" ry="13" fill={fur}   stroke={OUTLINE} strokeWidth="1.5" />
      <ellipse cx="32" cy="63" rx="10" ry="8"  fill={belly} />

      {/* ── Arme (vor dem Körper) ── */}
      <ellipse cx="16" cy="61" rx="6" ry="4" fill={fur} stroke={OUTLINE} strokeWidth="1.2" />
      <ellipse cx="48" cy="61" rx="6" ry="4" fill={fur} stroke={OUTLINE} strokeWidth="1.2" />

      <defs>
        <clipPath id={clipId}>
          <path d="M24,38 Q32,32 40,38 Q44,48 38,57 Q32,63 26,57 Q20,48 24,38 Z" />
        </clipPath>
        <radialGradient id={`${clipId}-spine`} cx="32" cy="54" r="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor={spineBase} />
          <stop offset="100%" stopColor={spineTip}  />
        </radialGradient>
      </defs>

      {/* ── Kleine Ohren (Kreise, oben an den Kopfseiten) ── */}
      <circle cx="23" cy="40" r="4" fill={fur} stroke={OUTLINE} strokeWidth="1.2" />
      <circle cx="41" cy="40" r="4" fill={fur} stroke={OUTLINE} strokeWidth="1.2" />

      {/* ── Kopf (oben schmal, Wangen breiter, Schnauze spitz) ── */}
      <path d="M24,38 Q32,32 40,38 Q44,48 38,57 Q32,63 26,57 Q20,48 24,38 Z" fill={head} stroke={OUTLINE} strokeWidth="1.5" strokeLinejoin="round" />

      <PetSnowflakes left={{ x: 3, y: 30 }} right={{ x: 60, y: 30 }} />
      <PetSun />

      {/* ── Schnauze (dunkel, untere Kopfhälfte) ── */}
      <path d="M26,52 Q24,59 32,63 Q40,59 38,52 Q32,50 26,52 Z" fill={snout} />

      {/* ── Augen (seitlich, auf Wangenhöhe) ── */}
      {eyesOpen(mood) && (blinking ? (
        <>
          <line x1="21" y1="49" x2="30" y2="49" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
          <line x1="34" y1="49" x2="43" y2="49" stroke={OUTLINE} strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="26" cy="49" r="5.5" fill={snout} clipPath={`url(#${clipId})`} />
          <circle cx="38" cy="49" r="5.5" fill={snout} clipPath={`url(#${clipId})`} />
          <circle cx="26" cy="49" r="3.5" fill={OUTLINE} />
          <circle cx="38" cy="49" r="3.5" fill={OUTLINE} />
          <circle cx="24.8" cy="47.8" r="1.2" fill="white" opacity="0.65" />
          <circle cx="36.8" cy="47.8" r="1.2" fill="white" opacity="0.65" />
        </>
      ))}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 19, t: 43, r: 33, b: 56 }}
        rightBox={{ l: 31, t: 43, r: 45, b: 56 }}
      />

      {/* ── Nase (am äußersten Schnauzenspitz) ── */}
      <ellipse cx="32" cy="62" rx="2.5" ry="1.8" fill={OUTLINE} opacity="0.9" />
      <ellipse cx="31.2" cy="61.4" rx="0.9" ry="0.7" fill="white" opacity="0.4" />

      <PetBlush mood={mood} leftCx={19} rightCx={45} cy={54} rx={4} ry={3} />

      {/* ── Schnurrhaare ── */}
      <line x1="26" y1="55" x2="12" y2="52" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
      <line x1="26" y1="57" x2="12" y2="57" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
      <line x1="26" y1="59" x2="12" y2="62" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
      <line x1="38" y1="55" x2="52" y2="52" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
      <line x1="38" y1="57" x2="52" y2="57" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />
      <line x1="38" y1="59" x2="52" y2="62" stroke={OUTLINE} strokeWidth="0.9" strokeLinecap="round" opacity="0.6" />

      <PetScarf x={12} y={63} width={40} knotCx={51} knotCy={68} />
    </PetSvg>
  );
}
