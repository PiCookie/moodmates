/**
 * Krokodil im Retro-Stil
 *
 * Erkennungsmerkmale: Augenhöcker, lange breite Schnauze mit Zähnen, Zackenkamm am Schwanz, heller Bauch.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, IVORY, line } from './v2/shared';

const SKIN: Record<Look, string> = {
  frozen:  '#a9c8e8',
  cold:    '#7f9c80',
  neutral: '#6fa83c',
  warm:    '#7dac34',
};

const BELLY: Record<Look, string> = {
  frozen:  '#eef5ff',
  cold:    '#dde3c4',
  neutral: '#e9efb0',
  warm:    '#f7eca0',
};

const SPIKE: Record<Look, string> = {
  frozen:  '#6f8fd6',
  cold:    '#54735c',
  neutral: '#48782a',
  warm:    '#567c22',
};

const HEAD = 'M33,19 C43,19 48,23 48,29 C48,33 54,35 54,41 C54,47 45,49 33,49 C21,49 12,47 12,41 C12,35 18,33 18,29 C18,23 23,19 33,19 Z';

// Maullinie je Stimmung: lächelnd, nach unten gezogen oder bibbernd. `teeth` sind die Höhen der Linie
// an den vier Zähnen, `corner` die Höhe der Mundwinkel.
const SMILE = { path: 'M14,40 Q33,47 52,40', corner: 40, teeth: [41.2, 42.5, 42.5, 41.2] };
const MOUTH: Record<Look, typeof SMILE> = {
  neutral: SMILE,
  warm:    SMILE,
  cold:    { path: 'M14,44 Q33,37 52,44', corner: 44, teeth: [42.8, 41.5, 41.5, 42.8] },
  frozen:  {
    path: 'M14,42 Q17.5,39.5 21,42 Q25,44.5 29,42 Q33,39.5 37,42 Q41,44.5 45,42 Q48.5,39.5 52,42',
    corner: 42,
    teeth: [40.8, 43, 43, 40.8],
  },
};

export function Crocodile({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const skin = SKIN[mood];
  const belly = BELLY[mood];
  const spike = SPIKE[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Langer Schwanz mit Zackenkamm ── */}
      <path d="M51,58 L57,55 L56.5,60.5 L63,59 L60,64.5 L66,66 L60.5,69 Z" fill={spike} {...line} />
      <path d="M44,58 C56,56 64,66 68,77 C58,79 48,76 42,72 Z" fill={skin} {...line} />

      {/* ── Körper mit Bauchschuppen ── */}
      <path d="M26,46 C19,49 15,57 15,65 C15,72 19,74 23,75 L43,75 C47,74 51,72 51,65 C51,57 47,49 40,46 Z" fill={skin} {...line} />
      <path d="M33,50 C40,50 43,58 42,65 C41,71 37,74 33,74 C29,74 25,71 24,65 C23,58 26,50 33,50 Z" fill={belly} />
      <path d="M25.5,61 Q33,63.5 40.5,61 M25,66.5 Q33,69 41,66.5 M27,71 Q33,73 39,71" {...line} strokeWidth="0.8" opacity="0.45" />

      {/* ── Füße mit Krallen und kurze Arme ── */}
      {[20, 46].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="74.5" rx="7.5" ry="4.2" fill={skin} {...line} />
          {[-3, 0, 3].map((dx) => (
            <ellipse key={dx} cx={cx + dx} cy="76.5" rx="0.9" ry="1.3" fill={IVORY} />
          ))}
        </g>
      ))}
      <ellipse cx="21" cy="59" rx="3.8" ry="6.5" fill={skin} {...line} transform="rotate(32 21 59)" />
      <ellipse cx="45" cy="59" rx="3.8" ry="6.5" fill={skin} {...line} transform="rotate(-32 45 59)" />

      {/* ── Kopf mit Augenhöckern und breiter Schnauze ── */}
      {/* Erst die Umrisse in doppelter Breite, dann die Füllungen darüber: so bleibt zwischen
          Höckern und Gesicht keine Linie stehen. */}
      {[24, 42].map((cx) => (
        <circle key={`o${cx}`} cx={cx} cy="20" r="7.5" {...line} strokeWidth="3" />
      ))}
      <path d={HEAD} {...line} strokeWidth="3" />
      {[24, 42].map((cx) => (
        <circle key={`f${cx}`} cx={cx} cy="20" r="7.5" fill={skin} />
      ))}
      <path d={HEAD} fill={skin} />
      {/* ── Maul über die ganze Schnauze, die Zähne hängen an dieser Linie ── */}
      <path d={`${MOUTH[mood].path} C50,47 43,48 33,48 C23,48 16,47 14,${MOUTH[mood].corner} Z`} fill={belly} />
      <path d={MOUTH[mood].path} {...line} />
      {[17.5, 23, 43, 48.5].map((x, i) => {
        const y = MOUTH[mood].teeth[i];
        return <path key={x} d={`M${x - 1.8},${y} L${x},${y + 3.4} L${x + 1.8},${y} Z`} fill={IVORY} {...line} strokeWidth="0.8" />;
      })}
      {[28.5, 37.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="34" rx="1.3" ry="1.7" fill={OUTLINE} opacity="0.75" />
      ))}

      <PetSnowflakes mood={mood} left={{ x: 3, y: 14 }} right={{ x: 62, y: 16 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={4} y={30} />

      <Face mood={mood} blinking={blinking} eyeY={23} eyeDx={9} mouthY={39} mouth={false} />
      <PetBlush mood={mood} leftCx={18} rightCx={48} cy={38} rx={2.8} ry={2.1} />
      <PetScarf mood={mood} x={19} y={46.5} width={28} knotCx={45} knotCy={52.5} small />
    </PetSvg>
  );
}
