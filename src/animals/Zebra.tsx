/**
 * Zebra im Retro-Stil
 *
 * Erkennungsmerkmale: schwarz-weiße Streifen, Stehmähne, dunkle Schnauze, Hufe, Schwanzquaste.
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

const COAT: Record<Shade, string> = {
  blue:   '#dbe8fb',
  own:    '#fdfbf7',
  yellow: '#fff5e2',
};

const STRIPE: Record<Shade, string> = {
  blue:   '#5d74a8',
  own:    '#3b3238',
  yellow: '#46342f',
};

const MUZZLE: Record<Shade, string> = {
  blue:   '#a9bbe0',
  own:    '#8d7f83',
  yellow: '#977f7a',
};

export function Zebra({ mood, tint, size = 80, blinking = false, ariaLabel }: AnimalProps) {
  // Unter Mütze und Hut verschwinden Mähne und Ohren, sonst ragen sie daneben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  const coat = COAT[tint];
  const stripe = STRIPE[tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel}>
      <PetShadow cx={33} />
      <PetIcicles y={75} />

      {/* ── Schwanz mit Quaste ── */}
      <path d="M45,62 C54,56 60,56 60,61" {...line} />
      <path d="M60,58 C65,61 64,68 60,69 C56,67 56,61 60,58 Z" fill={stripe} {...line} strokeWidth="1.2" />

      {/* ── Körper ── */}
      <path d="M22,48 C15,56 13,68 19,74 L47,74 C53,68 51,56 44,48 Z" fill={coat} {...line} />
      <path d="M17,60 L25,63 L16.5,65 Z M16,69 L25,70 L18,73 Z M49,60 L41,63 L49.5,65 Z M50,69 L41,70 L48,73 Z M24,52 L30,56 L22,57 Z M42,52 L36,56 L44,57 Z" fill={stripe} />

      {/* ── Hinterbeine mit Hufen ── */}
      {[{ cx: 16.5, dir: -1 }, { cx: 49.5, dir: 1 }].map(({ cx, dir }) => (
        <g key={cx}>
          <ellipse cx={cx} cy="72" rx="7" ry="5.2" fill={coat} {...line} />
          <ellipse cx={cx + dir * 2.4} cy="73" rx="3.6" ry="3.4" fill={stripe} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Vorderbeine mit Hufen ── */}
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},60 L${x},73 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},73 L${x + 8.5},60`} fill={coat} {...line} />
          <path d={`M${x + 0.8},62 L${x + 7.7},63.5 M${x + 0.8},67 L${x + 7.7},68`} stroke={stripe} strokeWidth="2" strokeLinecap="round" />
          <path d={`M${x},71.5 L${x + 8.5},71.5 L${x + 8.5},73.5 C${x + 8},77.5 ${x + 0.5},77.5 ${x},73.5 Z`} fill={stripe} {...line} strokeWidth="1.2" />
        </g>
      ))}

      {/* ── Stehmähne und Ohren ── */}
      {!hatted && <>
        <path d="M27,18 L26,9 L30,13 L31,3 L34,11 L38,4 L38,13 L42,10 L39,19 Z" fill={stripe} {...line} />
        <path d="M22,24 C17,18 15,10 17,7 C22,8 27,13 29,19 Z M44,24 C49,18 51,10 49,7 C44,8 39,13 37,19 Z" fill={coat} {...line} />
        <path d="M22,19 C20,16 19,13 19,11 C21.5,12 24,15 25.5,18 Z M44,19 C46,16 47,13 47,11 C44.5,12 42,15 40.5,18 Z" fill={stripe} />
      </>}

      {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
      <PetScarf x={19} y={46.5} width={28} knotCx={44} knotCy={52.5} small />

      {/* ── Kopf ── */}
      <path d="M33,16 C43,16 49,23 49,32 C49,39 45,42 44,46 C43,52 38,54 33,54 C28,54 23,52 22,46 C21,42 17,39 17,32 C17,23 23,16 33,16 Z" fill={coat} {...line} />
      {/* Streifen auf Stirn und Wangen */}
      <path d="M31,16.5 L33,25 L35,16.5 Z M23.5,20 L29,26 L21,23.5 Z M42.5,20 L37,26 L45,23.5 Z M17.3,29 L23,32 L17.3,34.5 Z M48.7,29 L43,32 L48.7,34.5 Z M19,39 L25,39.5 L21,42.5 Z M47,39 L41,39.5 L45,42.5 Z" fill={stripe} />
      <ellipse cx="33" cy="46" rx="10.5" ry="7.5" fill={MUZZLE[tint]} {...line} strokeWidth="1.2" />
      {[29, 37].map((cx) => (
        <ellipse key={cx} cx={cx} cy="43.5" rx="1.2" ry="1.6" fill={stripe} />
      ))}

      <PetSnowflakes left={{ x: 4, y: 12 }} right={{ x: 61, y: 14 }} />
      <PetSun />

      <Face mood={mood} blinking={blinking} eyeY={32} eyeDx={8} mouthY={47.5} />
      <PetBlush mood={mood} leftCx={22} rightCx={44} cy={39} rx={2.8} ry={2.1} />
    </PetSvg>
  );
}
