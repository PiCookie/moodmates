/**
 * Walross im Retro-Stil
 *
 * Erkennungsmerkmale: lange Stoßzähne, dicke Schnurrhaar-Polster, massiger Körper, Flossen.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { OUTLINE } from '../shared';
import { Face, IVORY, line } from './v2/shared';

const SKIN: Record<Look, string> = {
  frozen:  '#a3b6e0',
  cold:    '#a98a80',
  neutral: '#b57c60',
  warm:    '#c27f60',
};

const PAD: Record<Look, string> = {
  frozen:  '#dce8fb',
  cold:    '#d9c4ba',
  neutral: '#e8c3a4',
  warm:    '#f0c4a0',
};

export function Walrus({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const skin = SKIN[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Massiger Körper ── */}
      <path d="M33,36 C47,36 51,48 52,58 C55,66 56,74 46,76 L20,76 C10,74 11,66 14,58 C15,48 19,36 33,36 Z" fill={skin} {...line} />
      <path d="M22,62 Q25,65 29,64 M44,62 Q41,65 37,64 M24,70 Q33,73 42,70" {...line} strokeWidth="0.9" opacity="0.45" />

      {/* ── Flossen ── */}
      <path d="M17,57 C10,62 4,70 2,77 C8,79 16,78 21,72 C22,67 21,61 17,57 Z M49,57 C56,62 62,70 64,77 C58,79 50,78 45,72 C44,67 45,61 49,57 Z" fill={skin} {...line} />
      <path d="M7,77 L10,73 M12,78 L14,74 M59,77 L56,73 M54,78 L52,74" {...line} strokeWidth="0.9" opacity="0.6" />

      {/* Schal unter dem Kopf, damit Kopf, Schnurrbart und Zähne darüber liegen */}
      <PetScarf mood={mood} x={17} y={42.5} width={32} knotCx={47} knotCy={48.5} />

      {/* ── Kopf ── */}
      <ellipse cx="33" cy="29" rx="17.5" ry="16" fill={skin} {...line} />

      {/* ── Schnurrhaar-Polster und Nase ── */}
      <path d="M33,33 C38,29.5 47,32 46,39 C45,45 37,45.5 33,42 C29,45.5 21,45 20,39 C19,32 28,29.5 33,33 Z" fill={PAD[mood]} {...line} strokeWidth="1.2" />
      {[[24, 37], [26.5, 40], [23.5, 41], [42, 37], [39.5, 40], [42.5, 41]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.6" fill={OUTLINE} opacity="0.6" />
      ))}
      <ellipse cx="33" cy="31.5" rx="3.4" ry="2.3" fill={OUTLINE} />

      <PetSnowflakes mood={mood} left={{ x: 3, y: 14 }} right={{ x: 62, y: 16 }} />
      <PetSun mood={mood} />
      <PetSweat isHot={isHot} x={4} y={34} />

      <Face mood={mood} blinking={blinking} eyeY={23.5} eyeDx={8} mouthY={38} mouth={false} />
      <PetBlush mood={mood} leftCx={20.5} rightCx={45.5} cy={29.5} rx={2.8} ry={2.1} />

      {/* ── Stoßzähne ── */}
      <path d="M26,43.5 C25,49 25.5,55 28,61 C30,55 31,48 31,44 Z M40,43.5 C41,49 40.5,55 38,61 C36,55 35,48 35,44 Z" fill={IVORY} {...line} strokeWidth="1.3" />
    </PetSvg>
  );
}
