/**
 * Fee im Retro-Stil
 *
 * Erkennungsmerkmale: durchscheinende Flügel, Haarknoten mit Blume, Blütenkleid, Zauberstab mit Stern.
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

const SKIN: Record<Shade, string> = {
  blue:   '#d3e0f7',
  own:    '#f7d0b0',
  yellow: '#f4c29a',
};

const HAIR: Record<Shade, string> = {
  blue:   '#8fa6e0',
  own:    '#7a4a9e',
  yellow: '#8d48a0',
};

const DRESS: Record<Shade, string> = {
  blue:   '#a9bfee',
  own:    '#6cc46f',
  yellow: '#7fcb5c',
};

const WING: Record<Shade, string> = {
  blue:   '#e4eefc',
  own:    '#cdeefa',
  yellow: '#fbe6f4',
};

export function Fairy({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden Haarknoten und Blüte
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const skin = SKIN[tint];
  const hair = HAIR[tint];
  const dress = DRESS[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />

      {/* ── Flügel am Rücken ── */}
      {[undefined, 'translate(66 0) scale(-1 1)'].map((transform) => (
        <g key={transform ?? 'left'} transform={transform}>
          <path d="M28,50 C18,30 2,30 2,42 C2,52 14,55 28,53 Z" fill={WING[tint]} {...line} />
          <path d="M28,54 C16,54 5,60 8,68 C11,75 22,68 28,57 Z" fill={WING[tint]} {...line} />
          <path d="M25,50 C18,43 11,40 7,40 M25,56 C19,59 15,62 12,66" {...line} strokeWidth="0.8" opacity="0.45" />
        </g>
      ))}

      {/* ── Beine mit Schuhen ── */}
      {[27.5, 34.5].map((x) => (
        <rect key={x} x={x} y="64" width="4" height="13" rx="2" fill={skin} {...line} />
      ))}
      {[28.5, 37.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="78" rx="4.6" ry="2.8" fill={hair} {...line} />
      ))}

      {/* ── Arme ── */}
      <ellipse cx="22.5" cy="53" rx="3" ry="8" fill={skin} {...line} transform="rotate(32 22.5 53)" />
      <ellipse cx="43.5" cy="53" rx="3" ry="8" fill={skin} {...line} transform="rotate(-48 43.5 53)" />

      {/* ── Blütenkleid ── */}
      <path d="M29,43 C27,48 26,52 25,56 L19,69 Q23,66 26,70 Q30,66 33,71 Q36,66 40,70 Q43,66 47,69 L41,56 C40,52 39,48 37,43 Z" fill={dress} {...line} />
      <path d="M25.5,56 Q33,59 40.5,56" {...line} strokeWidth="1.1" />

      {/* ── Zauberstab mit Stern in der Hand ── */}
      <path d="M49,58 L56,44" {...line} strokeWidth="2.6" />
      <path d="M57,36 L58.8,40.6 L63.6,41 L60,44.2 L61.2,49 L57,46.4 L52.8,49 L54,44.2 L50.4,41 L55.2,40.6 Z" fill="#fbbf24" {...line} strokeWidth="1.1" />
      <circle cx="49.5" cy="57.5" r="3" fill={skin} {...line} />

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={23} y={42.5} width={20} knotCx={40} knotCy={48.5} small />

      {/* ── Haarknoten, Kopf mit spitzen Ohren, Pony ── */}
      {!hatted && <circle cx="33" cy="12" r="7" fill={hair} {...line} />}
      <path d="M20,28 L12,24 L19,36 Z M46,28 L54,24 L47,36 Z" fill={skin} {...line} />
      <ellipse cx="33" cy="30" rx="14" ry="14.5" fill={skin} {...line} />
      <path d="M19,31 C17,19 24,14 33,14 C42,14 49,19 47,31 C45,26 43,23 41,21 C37,25 28,26 23,24 C21,26 20,28 19,31 Z" fill={hair} {...line} />
      {!hatted && <>
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx="43" cy="12.8" r="2.3" fill="#f9a8d4" {...line} strokeWidth="0.8" transform={`rotate(${a} 43 16)`} />
        ))}
        <circle cx="43" cy="16" r="1.8" fill="#fbbf24" />
      </>}

      <PetSnowflakes left={{ x: 4, y: 14 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={31} eyeDx={6.4} mouthY={37.5} />
      <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={36.5} rx={2.6} ry={2} />
    </PetSvg>
  );
}
