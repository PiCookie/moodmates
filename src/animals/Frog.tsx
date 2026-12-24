/**
 * Frog im Retro-Stil
 *
 * Erkennungsmerkmale: Breiter Kopf, hervorquellende Kulleraugen, klebrige Zunge (warm).
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Zunge + Wangenrouge
 *   neutral  8–22 °C  Kulleraugen, breites Grinsen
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

const FROG_BODY: Record<Shade, string> = {
  blue:   '#c7d2fe',
  own:    '#86efac',
  yellow: '#d9f99d',
};

const FROG_DARK: Record<Shade, string> = {
  blue:   '#6366f1',
  own:    '#16a34a',
  yellow: '#65a30d',
};

export function Frog({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const body   = FROG_BODY[tint];
  const dark   = FROG_DARK[tint];
  // Eindeutige Mask-ID, da mehrere SVG-Instanzen gleichzeitig im DOM sein können. useId statt
  // Math.random: gleiche ID auf Server und Client (keine Hydration-Warnung), rein beim Rendern.
  // Sonderzeichen der useId-Ausgabe entfernen, damit url(#…) sicher bleibt.
  const maskId = `fm-${useId().replace(/[^A-Za-z0-9_-]/g, '')}`;

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={32} />
      <PetIcicles y={74} />

      {/* ── Körper ── */}
      <ellipse cx="32" cy="65" rx="15" ry="10" fill={body} stroke={dark} strokeWidth="1.5" />

      {/* ── Gliedmaßen ── */}
      <ellipse cx="11" cy="63" rx="8" ry="4.5" fill={body} stroke={dark} strokeWidth="1.5" />
      <ellipse cx="53" cy="63" rx="8" ry="4.5" fill={body} stroke={dark} strokeWidth="1.5" />
      <ellipse cx="22" cy="74" rx="9" ry="3.5" fill={body} stroke={dark} strokeWidth="1.5" />
      <ellipse cx="42" cy="74" rx="9" ry="3.5" fill={body} stroke={dark} strokeWidth="1.5" />

      {/* ── Kopf ── */}
      <ellipse cx="32" cy="43" rx="21" ry="17" fill={body} stroke={dark} strokeWidth="1.5" />

      {/* Mask: Augen-Outline nur außerhalb des Kopfes sichtbar */}
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="66" height="88" fill="white" />
          <ellipse cx="32" cy="43" rx="21" ry="17" fill="black" />
        </mask>
      </defs>

      {/* ── Augen-Kugeln — Fill ohne Stroke (keine Trennlinie), Outline via Mask ── */}
      <circle cx="20" cy="28" r="9" fill={body} />
      <circle cx="44" cy="28" r="9" fill={body} />
      <circle cx="20" cy="28" r="9" fill="none" stroke={dark} strokeWidth="1.5" mask={`url(#${maskId})`} />
      <circle cx="44" cy="28" r="9" fill="none" stroke={dark} strokeWidth="1.5" mask={`url(#${maskId})`} />

      <PetSnowflakes left={{ x: 3, y: 52 }} right={{ x: 60, y: 51 }} />
      <PetSun />

      {/* ── Augen-Pupillen ── */}
      {eyesOpen(mood) && (blinking ? (
        <>
          <ellipse cx="20" cy="29" rx="6" ry="2.5" fill={OUTLINE} />
          <ellipse cx="44" cy="29" rx="6" ry="2.5" fill={OUTLINE} />
        </>
      ) : (
        <>
          <circle cx="20" cy="29" r="6" fill={OUTLINE} />
          <circle cx="44" cy="29" r="6" fill={OUTLINE} />
          <circle cx="17.5" cy="26.5" r="2" fill="white" opacity="0.7" />
          <circle cx="41.5" cy="26.5" r="2" fill="white" opacity="0.7" />
        </>
      ))}

      {/* Frog sunglasses are larger (20×16 frames) to cover the bug-eyes */}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 13, t: 21, r: 27, b: 35 }}
        rightBox={{ l: 37, t: 21, r: 51, b: 35 }}
      />

      {/* ── Nasenlöcher ── */}
      <circle cx="29" cy="44" r="1.5" fill={dark} opacity="0.6" />
      <circle cx="35" cy="44" r="1.5" fill={dark} opacity="0.6" />

      <PetBlush mood={mood} leftCx={13} rightCx={51} cy={50} rx={6} ry={3.5} />

      {/* ── Mund ── */}
      {mood === 'neutral' && (
        <path d="M16,51 Q32,62 48,51" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}
      {mood === 'neutral' && warm && (
        <>
          <path d="M16,51 Q32,63 48,51" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <ellipse cx="32" cy="58" rx="8" ry="5" fill="#f9a8d4" />
          <ellipse cx="32" cy="62" rx="5" ry="3" fill="#f472b6" opacity="0.7" />
          <line x1="32" y1="51" x2="32" y2="58" stroke={OUTLINE} strokeWidth="1" strokeLinecap="round" />
        </>
      )}
      {mood === 'frozen' && (
        <path d="M16,52 Q21,48 26,52 Q31,56 36,52 Q41,48 46,52" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}

      <PetScarf x={10} y={58} width={44} knotCx={53} knotCy={63} />
    </PetSvg>
  );
}
