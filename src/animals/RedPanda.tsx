/**
 * Roter Panda im Retro-Stil
 *
 * Erkennungsmerkmale: Rostbraunes Fell, buschiger geringelter Schwanz,
 * Waschbär-ähnliches Gesicht mit weißen Wangenflecken, dunkle Augenringe.
 *
 * Schichten (hinten → vorne):
 *   Schwanz → Füße → Körper → Arme → Ohren → Kopf → Muster → Gesicht
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Wangenrouge
 *   neutral  8–22 °C  runde Augen, entspanntes Lächeln
 *   cold     0–8 °C  besorgte Augen, Schal, Schneeflocken, Zittern
 *   frozen    < 0 °C  X-Augen, Eiszapfen, Schal, starkes Zittern
 */

import type { Shade, AnimalProps } from '../shared';
import { OUTLINE, eyesOpen } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
  
} from '../petParts';

const ROTER_PANDA_FUR: Record<Shade, string> = {
  blue:   '#c7d2fe',
  own:    '#b45309',
  yellow: '#92400e',
};

const ROTER_PANDA_DARK: Record<Shade, string> = {
  blue:   '#4338ca',
  own:    '#7c2d12',
  yellow: '#431407',
};

const ROTER_PANDA_STRIPE: Record<Shade, string> = {
  blue:   '#312e81',
  own:    '#1c0a06',
  yellow: '#1c0a06',
};

/** Dunkle Augenringe — Waschbär-Hauptmerkmal */
const EYE_MASK = '#2d1002';
/** Helle Wangen/Maulbereich */
const MUZZLE   = '#fef9f0';
/** Weiße Ohreninnenseite */
const EAR_INNER = '#fef2f2';

export function RedPanda({ mood, tint, warm, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur    = ROTER_PANDA_FUR[tint];
  const dark   = ROTER_PANDA_DARK[tint];
  const stripe = ROTER_PANDA_STRIPE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={74} />

      {/* ── Buschiger Schwanz (hinter Körper, voluminös mit Ringen) ── */}
      <path d="M44,72 Q56,67 57,52 Q57,39 50,35" stroke={OUTLINE} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M44,72 Q56,67 57,52 Q57,39 50,35" stroke={fur}     strokeWidth="11" strokeLinecap="round" fill="none" />
      {/* Dunkle Ringe via Dash-Muster direkt auf dem Pfad */}
      <path d="M44,72 Q56,67 57,52 Q57,39 50,35" stroke={stripe}  strokeWidth="11" strokeLinecap="butt"  fill="none" strokeDasharray="7 10" strokeDashoffset="2" opacity="0.75" />

      {/* ── Füße ── */}
      <ellipse cx="23" cy="74" rx="8.5" ry="3.5" fill={fur} stroke={dark} strokeWidth="1.3" />
      <ellipse cx="41" cy="74" rx="8.5" ry="3.5" fill={fur} stroke={dark} strokeWidth="1.3" />

      {/* ── Körper ── */}
      <ellipse cx="32" cy="62" rx="13" ry="14" fill={fur} stroke={dark} strokeWidth="1.5" />

      {/* ── Arme (vor Körper) ── */}
      <ellipse cx="15" cy="61" rx="5" ry="7" fill={fur} stroke={dark} strokeWidth="1.5" transform="rotate(-10 15 61)" />
      <ellipse cx="49" cy="61" rx="5" ry="7" fill={fur} stroke={dark} strokeWidth="1.5" transform="rotate(10 49 61)" />

      {/* ── Spitze Ohren (hinter Kopf) ── */}
      <ellipse cx="20" cy="18" rx="5.5" ry="7" fill={fur}     stroke={dark}    strokeWidth="1.5" transform="rotate(-15 20 18)" />
      <ellipse cx="44" cy="18" rx="5.5" ry="7" fill={fur}     stroke={dark}    strokeWidth="1.5" transform="rotate(15 44 18)" />
      <ellipse cx="20" cy="18" rx="3"   ry="4" fill={EAR_INNER}                                  transform="rotate(-15 20 18)" />
      <ellipse cx="44" cy="18" rx="3"   ry="4" fill={EAR_INNER}                                  transform="rotate(15 44 18)" />

      {/* ── Kopf ── */}
      <circle cx="32" cy="33" r="15" fill={fur} stroke={dark} strokeWidth="1.5" />

      {/* ── Heller Maulbereich (Waschbär-Weiß) ── */}
      <ellipse cx="32" cy="40" rx="10" ry="7" fill={MUZZLE} opacity="0.85" />

      {/* ── Dunkle Augenringe (Hauptmerkmal) ── */}
      <ellipse cx="24" cy="31" rx="5.5" ry="5" fill={EYE_MASK} opacity="0.85" />
      <ellipse cx="40" cy="31" rx="5.5" ry="5" fill={EYE_MASK} opacity="0.85" />

      <PetSnowflakes left={{ x: 3, y: 20 }} right={{ x: 60, y: 20 }} />
      <PetSun />

      {/* ── Stirnstreifen (charakteristisches Muster) ── */}
      <line x1="28" y1="20" x2="30" y2="26" stroke={stripe} strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      <line x1="32" y1="19" x2="32" y2="26" stroke={stripe} strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      <line x1="36" y1="20" x2="34" y2="26" stroke={stripe} strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />

      {/* ── Augen (weiß auf dunklen Ringen) ── */}
      {eyesOpen(mood) && (blinking ? (
        <>
          <line x1="20" y1="31" x2="28" y2="31" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="31" x2="44" y2="31" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="24" cy="31" r="3"   fill="white"   opacity="0.9" />
          <circle cx="40" cy="31" r="3"   fill="white"   opacity="0.9" />
          <circle cx="24" cy="31" r="1.7" fill={OUTLINE} />
          <circle cx="40" cy="31" r="1.7" fill={OUTLINE} />
          <circle cx="23" cy="30" r="0.7" fill="white"   opacity="0.7" />
          <circle cx="39" cy="30" r="0.7" fill="white"   opacity="0.7" />
        </>
      ))}

      {/* ── Frozen: weiße X-Augen auf dunklen Ringen ── */}
      {mood === 'frozen' && (
        <>
          <line x1="21" y1="28" x2="27" y2="34" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="27" y1="28" x2="21" y2="34" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="37" y1="28" x2="43" y2="34" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="43" y1="28" x2="37" y2="34" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {/* ── Nase ── */}
      <ellipse cx="32" cy="39" rx="2.5" ry="1.8" fill={OUTLINE} opacity="0.8" />
      <ellipse cx="31.1" cy="38.3" rx="1" ry="0.7" fill="white" opacity="0.3" />

      <PetBlush mood={mood} leftCx={15} rightCx={49} cy={43} rx={5} ry={3} />

      {/* ── Mund ── */}
      {mood === 'neutral' && (
        <path d="M29,43 Q32,47 35,43" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}
      {mood === 'neutral' && warm && (
        <path d="M28,43 Q32,48 36,43" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}
      {mood === 'frozen' && (
        <path d="M27,44 Q30,40 32,44 Q34,40 37,44" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}

      <PetScarf x={14} y={47} width={36} knotCx={49} knotCy={52} small />
    </PetSvg>
  );
}
