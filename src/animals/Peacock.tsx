/**
 * Pfau im Retro-Stil
 *
 * Erkennungsmerkmale: aufgestelltes Federrad mit Augenflecken, Federkrönchen, blauer Körper, kleiner Schnabel.
 */

import type { Look, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSweat, PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { Face, line } from './v2/shared';

const BODY: Record<Look, string> = {
  frozen:  '#8fabe8',
  cold:    '#5b6fae',
  neutral: '#2b6fd1',
  warm:    '#2873d6',
};

const FAN: Record<Look, string> = {
  frozen:  '#b7d0f7',
  cold:    '#6c9a8e',
  neutral: '#2fa56a',
  warm:    '#3aab5c',
};

const EYE: Record<Look, string> = {
  frozen:  '#eef5ff',
  cold:    '#d9c88a',
  neutral: '#f7cd4d',
  warm:    '#ffc62b',
};

const FACE: Record<Look, string> = {
  frozen:  '#dce8fb',
  cold:    '#dfe3ee',
  neutral: '#e8f2ff',
  warm:    '#f4f4ff',
};

const BEAK: Record<Look, string> = {
  frozen:  '#b6c4ea',
  cold:    '#c9a574',
  neutral: '#f2a93b',
  warm:    '#f7a82c',
};

// Federn des Rads: Winkel um den Körpermittelpunkt.
const FEATHERS = [-105, -75, -45, -15, 15, 45, 75, 105];

export function Peacock({ mood, isHot, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  const body = BODY[mood];
  const beak = BEAK[mood];

  return (
    <PetSvg size={size} shivering={mood === 'cold' || mood === 'frozen'} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles mood={mood} y={75} />

      {/* ── Federrad mit Augenflecken ── */}
      {FEATHERS.map((a) => (
        <g key={a} transform={`rotate(${a} 33 52)`}>
          <ellipse cx="33" cy="28" rx="8.5" ry="23" fill={FAN[mood]} {...line} />
          {/* Die obersten Federn bleiben ohne Auge, damit sich das Krönchen abhebt. */}
          {Math.abs(a) > 20 && (
            <>
              <ellipse cx="33" cy="14" rx="4.6" ry="6" fill={EYE[mood]} />
              <ellipse cx="33" cy="15" rx="2.4" ry="3.2" fill={body} />
            </>
          )}
        </g>
      ))}

      {/* ── Füße ── */}
      {[27, 39].map((x) => (
        <g key={x}>
          <path d={`M${x},71 L${x},77 M${x - 4},79 L${x},76.5 L${x + 4},79 M${x},76.5 L${x},79.5`} {...line} strokeWidth="3.4" />
          <path d={`M${x},71 L${x},77 M${x - 4},79 L${x},76.5 L${x + 4},79 M${x},76.5 L${x},79.5`} stroke={beak} strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </g>
      ))}

      {/* ── Körper ── */}
      <path d="M33,42 C43,42 47,54 46,62 C45,70 40,73 33,73 C26,73 21,70 20,62 C19,54 23,42 33,42 Z" fill={body} {...line} />

      {/* ── Federkrönchen ── */}
      <path d="M33,19 L33,9 M29,20 L24,11 M37,20 L42,11" {...line} />
      {[[33, 8], [23.5, 10], [42.5, 10]].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="2.6" fill={body} {...line} strokeWidth="1.2" />
      ))}

      {/* ── Kopf ── */}
      <ellipse cx="33" cy="31" rx="13.5" ry="13.5" fill={body} {...line} />
      <path d="M33,24 C36,21 43,23 43,31 C43,38 38,42 33,42 C28,42 23,38 23,31 C23,23 30,21 33,24 Z" fill={FACE[mood]} />

      {/* ── Schnabel ── */}
      <path d="M29.5,35.5 C31,34.3 35,34.3 36.5,35.5 C35.5,38.5 34,40 33,41 C32,40 30.5,38.5 29.5,35.5 Z" fill={beak} {...line} strokeWidth="1.2" />

      <PetSnowflakes mood={mood} left={{ x: 2, y: 8 }} right={{ x: 64, y: 8 }} />
      <PetSun mood={mood} cx={61} cy={8} />
      <PetSweat isHot={isHot} x={0} y={24} />

      <Face mood={mood} blinking={blinking} eyeY={30} eyeDx={5.8} mouthY={39} mouth={false} />
      <PetBlush mood={mood} leftCx={25} rightCx={41} cy={35.5} rx={2.4} ry={1.9} />
      <PetScarf mood={mood} x={22} y={42.5} width={22} knotCx={41} knotCy={48.5} small />
    </PetSvg>
  );
}
