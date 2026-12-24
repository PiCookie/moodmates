/**
 * Turtle im Retro-Stil
 *
 * Bauchansicht: Brauner Panzer (Carapax) im Hintergrund, hellgelbes Plastron
 * (Bauch) im Zentrum. Grüne Gliedmaßen lugen an den Seiten hervor.
 *
 * Schichten (hinten → vorne):
 *   Panzer → Plastron → Muster → Gliedmaßen → Kopf
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Wangenrouge
 *   neutral  8–22 °C  runde Augen, kleines Lächeln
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

/** Gliedmaßen + Kopf */
const TURTLE_LIMB: Record<Shade, string> = {
  blue:   '#c7d2fe',
  own:    '#86efac',
  yellow: '#d9f99d',
};

const TURTLE_LIMB_DARK: Record<Shade, string> = {
  blue:   '#6366f1',
  own:    '#15803d',
  yellow: '#65a30d',
};

/** Panzer (Carapax) — braun/olive */
const TURTLE_SHELL: Record<Shade, string> = {
  blue:   '#6878a0',
  own:    '#7a5c1e',
  yellow: '#8b6014',
};

/** Plastron (Bauch) — gelblich-creme */
const TURTLE_BELLY: Record<Shade, string> = {
  blue:   '#b8c8dc',
  own:    '#d4c458',
  yellow: '#dcc038',
};

export function Turtle({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const limb  = TURTLE_LIMB[tint];
  const lDark = TURTLE_LIMB_DARK[tint];
  const shell = TURTLE_SHELL[tint];
  const belly = TURTLE_BELLY[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={74} />

      {/* ── Panzer (Carapax) im Hintergrund — braun, breiter Rand um Plastron ── */}
      <ellipse cx="32" cy="56" rx="22" ry="17" fill={shell} stroke={OUTLINE} strokeWidth="1.5" />

      {/* ── Plastron (Bauch) — gelblich, zentral vorne ── */}
      <ellipse cx="32" cy="56" rx="14" ry="13" fill={belly} stroke={OUTLINE} strokeWidth="1" />

      {/* ── Plastron-Muster (vereinfachtes Schildkröten-Muster) ── */}
      <line x1="32" y1="44" x2="32" y2="68" stroke={OUTLINE} strokeWidth="0.9" opacity="0.3" />
      <line x1="32" y1="51" x2="22" y2="49" stroke={OUTLINE} strokeWidth="0.9" opacity="0.25" />
      <line x1="32" y1="51" x2="42" y2="49" stroke={OUTLINE} strokeWidth="0.9" opacity="0.25" />
      <line x1="32" y1="61" x2="20" y2="63" stroke={OUTLINE} strokeWidth="0.9" opacity="0.25" />
      <line x1="32" y1="61" x2="44" y2="63" stroke={OUTLINE} strokeWidth="0.9" opacity="0.25" />

      {/* ── Gliedmaßen (vor Panzer/Bauch, hinter Kopf) ── */}
      <ellipse cx="11"  cy="57" rx="7" ry="4.5" fill={limb} stroke={lDark} strokeWidth="1.5" />
      <ellipse cx="53" cy="57" rx="7" ry="4.5" fill={limb} stroke={lDark} strokeWidth="1.5" />
      <ellipse cx="22" cy="72" rx="8" ry="3.5" fill={limb} stroke={lDark} strokeWidth="1.5" />
      <ellipse cx="42" cy="72" rx="8" ry="3.5" fill={limb} stroke={lDark} strokeWidth="1.5" />

      <PetSnowflakes left={{ x: 3, y: 44 }} right={{ x: 62, y: 39 }} />
      <PetSun />

      {/* ── Kopf (grün, vorne) ── */}
      <circle cx="32" cy="30" r="13" fill={limb} stroke={lDark} strokeWidth="1.5" />

      {/* ── Augen ── */}
      {eyesOpen(mood) && (blinking ? (
        <>
          <line x1="23" y1="27" x2="29" y2="27" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="35" y1="27" x2="41" y2="27" stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="26" cy="27" r="3.5" fill={OUTLINE} />
          <circle cx="38" cy="27" r="3.5" fill={OUTLINE} />
          <circle cx="24.8" cy="25.8" r="1.2" fill="white" opacity="0.65" />
          <circle cx="36.8" cy="25.8" r="1.2" fill="white" opacity="0.65" />
        </>
      ))}

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 20, t: 23, r: 31, b: 34 }}
        rightBox={{ l: 33, t: 23, r: 44, b: 34 }}
      />

      {/* ── Nasenlöcher ── */}
      <circle cx="29.5" cy="33" r="1.3" fill={lDark} opacity="0.6" />
      <circle cx="34.5" cy="33" r="1.3" fill={lDark} opacity="0.6" />

      <PetBlush mood={mood} leftCx={18} rightCx={46} cy={35} rx={5} ry={3} />

      {/* ── Mund ── */}
      {mood === 'neutral' && (
        <path d="M27,37 Q32,41 37,37" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}
      {mood === 'frozen' && (
        <path d="M24,37 Q27,34 30,37 Q33,40 36,37 Q39,34 42,37" stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}

      <PetScarf x={16} y={40} width={32} knotCx={47} knotCy={44} small />
    </PetSvg>
  );
}
