/**
 * Elefant im Retro-Stil, Version 2
 *
 * Erkennungsmerkmale: große Fächerohren, Rüssel mittig mit eingerollter Spitze
 * (Hauptmerkmal), sitzt aufrecht, Zehennägel.
 *
 * Schichten (hinten → vorne):
 *   Schwanz → Ohren → Körper → Hinterbeine → Vorderbeine → Kopf → Gesicht → Schal → Rüssel
 *
 * Look (the ranges below are only an example, the app decides):
 *   warm    ≥ 22 °C  Sonnenbrille + Wangenrouge
 *   neutral  8–22 °C  runde Augen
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

const ELEFANT_FUR: Record<Look, string> = {
  frozen:  '#bfdbfe',
  cold:    '#cbd5e1',
  neutral: '#9fb0c6',
  warm:    '#b3a9a3',
};

const ELEFANT_EAR_INNER: Record<Look, string> = {
  frozen:  '#dbeafe',
  cold:    '#e2e8f0',
  neutral: '#e6b8c0',
  warm:    '#eeb4a4',
};

const IVORY = '#f8f1de';

export function ElephantV2({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const fur      = ELEFANT_FUR[mood];
  const earInner = ELEFANT_EAR_INNER[mood];
  const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Schwanz ── */}
      <path d="M55,68 C61,68 64,64 62,59" {...line} />
      <ellipse cx="62" cy="58.5" rx="1.6" ry="2.6" fill={OUTLINE} />

      {/* ── Ohren (hinter dem Kopf) ── */}
      <path d="M23,26 C13,17 2,22 2,35 C2,47 11,54 23,48 Z" fill={fur} {...line} />
      <path d="M43,26 C53,17 64,22 64,35 C64,47 55,54 43,48 Z" fill={fur} {...line} />
      <path d="M18,29 C11,24 6,28 6,36 C6,43 11,48 18,45 Z" fill={earInner} />
      <path d="M48,29 C55,24 60,28 60,36 C60,43 55,48 48,45 Z" fill={earInner} />

      {/* ── Körper ── */}
      <path d="M21,49 C16,55 13,65 14,71 C15,75 18,75 22,75 L44,75 C48,75 51,75 52,71 C53,65 50,55 45,49 Z" fill={fur} {...line} />

      {/* ── Hinterbeine: seitlich nach vorn gestreckt, Sohlen mit Zehennägeln ── */}
      {[13.5, 52.5].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="70" rx="8.5" ry="7" fill={fur} {...line} />
          <ellipse cx={cx} cy="71.5" rx="5" ry="3.8" fill={earInner} />
          {[-3.5, 0, 3.5].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy={dx === 0 ? 65.3 : 66.2} rx="1.2" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* ── Vorderbeine mit Zehennägeln ── */}
      {[20, 36].map((x) => (
        <g key={x}>
          <path d={`M${x},60 L${x},72 C${x},78 ${x + 10},78 ${x + 10},72 L${x + 10},60`} fill={fur} {...line} />
          {[2.5, 5, 7.5].map((dx) => (
            <ellipse key={dx} cx={x + dx} cy="74.2" rx="1.1" ry="1.4" fill={IVORY} />
          ))}
        </g>
      ))}

      {/* ── Kopf mit Haarbüschel ── */}
      <path d="M33,18.5 Q31,15 31.5,12.5 M33,18.5 Q34.5,15 37,14" {...line} />
      <circle cx="33" cy="36" r="17.5" fill={fur} {...line} />

      <PetSnowflakes mood={mood} left={{ x: 6, y: 13 }} right={{ x: 60, y: 16 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} y={18} />

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1="21" y1="34" x2="26" y2="34" {...line} />
          <line x1="40" y1="34" x2="45" y2="34" {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          <ellipse cx="23.5" cy="34" rx="2.3" ry="2.9" fill={OUTLINE} />
          <ellipse cx="42.5" cy="34" rx="2.3" ry="2.9" fill={OUTLINE} />
          <circle cx="24.1" cy="32.8" r="0.9" fill="white" />
          <circle cx="43.1" cy="32.8" r="0.9" fill="white" />
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: 29, w: 12, h: 10, rx: 4 }}
        leftX={17.5} rightX={36.5}
        leftTemple={[17.5, 34, 16, 32.5]}
        rightTemple={[48.5, 34, 50, 32.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: 20, y1: 27.5, x2: 26, y2: 29.5 }}
        rightBrow={{ x1: 40, y1: 29.5, x2: 46, y2: 27.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: 20.5, t: 31, r: 26.5, b: 37 }}
        rightBox={{ l: 39.5, t: 31, r: 45.5, b: 37 }}
      />

      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={42} rx={3.5} ry={2.5} />

      <PetScarf mood={mood} x={17} y={50} width={32} knotCx={46} knotCy={57} />

      {/* ── Rüssel: oben offen, damit er nahtlos aus dem Gesicht wächst ── */}
      <path d="M28,37 C28,50 26.5,58 30,63 C34,68 43,66 43.5,59 C43.5,56 39.5,56 39,58.5 C38.5,62 35,61.5 35,58 C35,52 38,48 38,37" fill={fur} {...line} />
      <path d="M30.5,49 Q33,50 35.5,49 M30.3,53.5 Q32.5,54.5 34.8,53.5" {...line} strokeWidth="1" opacity="0.6" />
    </PetSvg>
  );
}
