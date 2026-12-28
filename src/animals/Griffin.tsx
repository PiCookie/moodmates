/**
 * Greif im Retro-Stil
 *
 * Erkennungsmerkmale: Adlerkopf mit Hakenschnabel und Federohren, Flügel, Löwenkörper mit Schwanzquaste,
 * vorne Vogelkrallen, hinten Löwenpfoten.
 */

import { useContext } from 'react';
import { WearContext } from '../wear';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

const LION: Record<Shade, string> = {
  blue:   '#a3b6e0',
  own:    '#d79a3f',
  yellow: '#e3983a',
};

const FEATHER: Record<Shade, string> = {
  blue:   '#eef5ff',
  own:    '#fbf5ea',
  yellow: '#fff2da',
};

const WING: Record<Shade, string> = {
  blue:   '#7f93c8',
  own:    '#935f2c',
  yellow: '#a05f26',
};

const BEAK: Record<Shade, string> = {
  blue:   '#b6c4ea',
  own:    '#f8b52a',
  yellow: '#ffc21f',
};

const WING_PATH = 'M22,52 C14,48 8,40 2,30 C0,37 1,41 3,44 C0,44 -1,43 -3,42 C-2,49 2,53 7,54 C5,55 3,55 1,55 C5,61 13,63 22,62 Z';

export function Griffin({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden Federohren und Schopf
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const lion = LION[tint];
  const feather = FEATHER[tint];
  const beak = BEAK[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Flügel hinter dem Körper ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          <path d={WING_PATH} fill={WING[tint]} {...line} />
          <path d="M6,44 Q12,50 20,54 M7,54 Q13,57 20,58" {...line} strokeWidth="0.9" opacity="0.5" />
        </g>
      ))}

      {/* ── Löwenschwanz mit Quaste ── */}
      <path d="M46,73 C58,77 65,70 62,62" {...line} strokeWidth="4.8" />
      <path d="M46,73 C58,77 65,70 62,62" stroke={lion} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M62,55 C67,59 66,66 62,67 C58,65 58,59 62,55 Z" fill={WING[tint]} {...line} strokeWidth="1.2" />

      {/* ── Löwenkörper ── */}
      <path d="M28,44 C20,47 16,55 16,64 C16,70 17,72 19,74 L47,74 C49,72 50,70 50,64 C50,55 46,47 38,44 Z" fill={lion} {...line} />

      {/* ── Hinten Löwenpfoten ── */}
      {[{ cx: 17, dir: -1 }, { cx: 49, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="71.5" rx="7.4" ry="6.2" fill={lion} {...line} />
          <ellipse cx={cx + dir * 0.6} cy="73.4" rx="3.2" ry="2.6" fill={feather} />
          {[-3.4, 0, 3.4].map((dx) => (
            <circle key={dx} cx={cx + dir * 0.6 + dx} cy={dx === 0 ? 68.3 : 69.4} r="1.3" fill={feather} />
          ))}
        </g>
      ))}

      {/* ── Vorne kräftige Vogelbeine: oben Löwenfell, unten Fänge mit Krallen ── */}
      {[27.5, 38.5].map((x) => (
        <g key={x}>
          <path d={`M${x - 4},58 L${x - 3.5},71 L${x + 3.5},71 L${x + 4},58`} fill={lion} {...line} />
          <path d={`M${x - 3.5},70 C${x - 7},72 ${x - 8},76 ${x - 6},78 L${x - 3},75.5 L${x},79.5 L${x + 3},75.5 L${x + 6},78 C${x + 8},76 ${x + 7},72 ${x + 3.5},70 Z`} fill={beak} {...line} strokeWidth="1.3" />
        </g>
      ))}

      {/* ── Federbrust ── */}
      <path d="M26,43 C21,45 19.5,50 21,55 Q24,56 26,53.5 L27,61 L31,57 L33,64 L35,57 L39,61 L40,53.5 Q42,56 45,55 C46.5,50 45,45 40,43 Z" fill={feather} {...line} />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={21} y={42.5} width={24} knotCx={42} knotCy={48.5} small />

      {/* ── Federohren und Adlerkopf ── */}
      {!hatted && <path d="M22,22 C17,17 15,11 16,5 C22,8 27,13 29,18 Z M44,22 C49,17 51,11 50,5 C44,8 39,13 37,18 Z" fill={lion} {...line} />}
      <ellipse cx="33" cy="30" rx="16" ry="15.5" fill={feather} {...line} />
      {!hatted && <path d="M31,15 C31,11 33,9 36,9 C35,11 35,12 38,12 Z" fill={feather} {...line} />}

      {/* ── Hakenschnabel ── */}
      <path d="M26.5,33 C29,30.5 37,30.5 39.5,33 C39,38 36.5,42 33,44 C33,41 31,39 28.5,38 C27,36.5 26.5,35 26.5,33 Z" fill={beak} {...line} strokeWidth="1.3" />

      <PetSnowflakes left={{ x: 3, y: 12 }} right={{ x: 62, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={27} eyeDx={8} mouthY={39} mouth={false} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={34} rx={2.6} ry={2} />
    </PetSvg>
  );
}
