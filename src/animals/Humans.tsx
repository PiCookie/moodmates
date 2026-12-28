/**
 * Menschen im Retro-Stil: Junge, Mädchen, Mann, Frau, Opa, Oma
 *
 * Alle teilen sich Körper, Kopf und Gesicht; Haare, Kleidung und Hautton unterscheiden sie.
 * Die Kinder sind etwas kleiner gezeichnet.
 */

import { useContext } from 'react';
import type { ReactNode } from 'react';
import type { Shade, AnimalProps } from '../shared';
import {
  PetSvg, PetShadow, PetIcicles, PetSun,
  PetSnowflakes, PetScarf, PetBlush,
} from '../petParts';
import { WearContext } from '../wear';
import { Face, line } from './v2/shared';
import { isHatted } from '../outfit';

type Tone = 'light' | 'tan' | 'brown';

const SKIN: Record<Tone, Record<Shade, string>> = {
  light: { blue:   '#d3e0f7', own:     '#f7d0b0', yellow: '#f4c29a' },
  tan:   { blue:   '#bccbe8', own:     '#dba478', yellow: '#d69a68' },
  brown: { blue:   '#9aa9cf', own:     '#a8714c', yellow: '#a66a40' },
};

// Blauschleier über Haaren und Kleidung, wenn gefroren.
const FROST = '#bfdbfe';

interface FigureProps extends AnimalProps {
  tone: Tone;
  child?: boolean;
  /** Haare hinter dem Kopf. */
  back?: ReactNode;
  /** Haare und anderes vor dem Kopf, unter Brille und Augen. */
  hair: ReactNode;
  /** Oberteil (Farbe der Ärmel) und Kleidung ab der Hüfte. */
  top: string;
  clothes: ReactNode;
  /** Was über dem Gesicht liegt (Brille, Schnurrbart). */
  front?: ReactNode;
  /** Liegt auch über dem Mund der Stimmungen; nur für Erwachsene, ohne die Verkleinerung der Kinder */
  overMouth?: ReactNode;
  mouthY?: number;
}

function Figure({
  mood, tint, size = 80, blinking = false, ariaLabel,
  tone, child = false, back, hair, top, clothes, front, overMouth, mouthY = 38.5,
}: FigureProps) {
  const skin = SKIN[tone][tint];

  return (
    <PetSvg size={size} ariaLabel={ariaLabel} overFace={overMouth}>
      <PetShadow cx={33} />
      <PetIcicles y={76} />
      <PetSnowflakes left={{ x: 4, y: 12 }} right={{ x: 61, y: 12 }} />
      <PetSun />

      {/* Kinder: um die Fußlinie verkleinert */}
      <g transform={child ? 'translate(33 80) scale(0.9) translate(-33 -80)' : undefined}>
        {back}

        {/* ── Arme mit Händen ── */}
        {[{ x: 20.5, a: 22 }, { x: 45.5, a: -22 }].map(({ x, a }) => (
          <g key={x} transform={`rotate(${a} ${x} 55)`}>
            <ellipse cx={x} cy="61.5" rx="2.8" ry="3" fill={skin} {...line} />
            <ellipse cx={x} cy="53" rx="3.8" ry="8.5" fill={top} {...line} />
          </g>
        ))}

        {clothes}

        {/* Schal unter dem Kopf, damit das Kinn darüber liegt */}
        <PetScarf x={22} y={42} width={22} knotCx={41} knotCy={48} small />

        {/* ── Kopf mit Ohren ── */}
        {[18.8, 47.2].map((cx) => (
          <circle key={cx} cx={cx} cy="31.5" r="3.2" fill={skin} {...line} />
        ))}
        <ellipse cx="33" cy="30" rx="14.5" ry="15" fill={skin} {...line} />

        {hair}

        <Face mood={mood} blinking={blinking} eyeY={31.5} eyeDx={6.5} mouthY={mouthY} />
        <PetBlush mood={mood} leftCx={23.5} rightCx={42.5} cy={37} rx={2.8} ry={2.1} />
        {front}
      </g>
    </PetSvg>
  );
}

/** Zwei Beine mit Schuhen; `top` ist der obere Ansatz. */
function Legs({ color, shoe, top = 63 }: { color: string; shoe: string; top?: number }) {
  return (
    <>
      {[24.5, 34.5].map((x) => (
        <rect key={x} x={x} y={top} width="7" height={77 - top} rx="2" fill={color} {...line} />
      ))}
      {[26.5, 39.5].map((cx) => (
        <ellipse key={cx} cx={cx} cy="78" rx="6" ry="3.2" fill={shoe} {...line} />
      ))}
    </>
  );
}

/** Oberkörper mit Schultern. */
function Torso({ color, bottom = 66 }: { color: string; bottom?: number }) {
  return <path d={`M27,43 C23,45 22,51 22,${bottom} L44,${bottom} C44,51 43,45 39,43 Z`} fill={color} {...line} />;
}

/** Runde Brille der Großeltern. */
function Glasses() {
  return (
    <g {...line} strokeWidth="1.1" fill="none">
      <circle cx="26.5" cy="31.5" r="5" />
      <circle cx="39.5" cy="31.5" r="5" />
      <path d="M31.5,31 Q33,29.8 34.5,31" />
    </g>
  );
}

const color = (tint: Shade, normal: string) => (tint === 'blue' ? FROST : normal);

export function Boy(props: AnimalProps) {
  const { tint } = props;
  const hair = color(tint, '#8a5a32');
  const shirt = color(tint, '#3f9ae0');
  return (
    <Figure
      {...props} child tone="light" top={shirt}
      clothes={<>
        <Legs color={SKIN.light[tint]} shoe={color(tint, '#e8453c')} top={66} />
        <Torso color={shirt} bottom={62} />
        <path d="M22,61 L44,61 L44,70 L34.5,70 L33,66 L31.5,70 L22,70 Z" fill={color(tint, '#4b5d78')} {...line} />
        <path d="M23.4,52 L42.6,52 M23,56.5 L43,56.5" stroke="#fdfaf3" strokeWidth="2" opacity="0.8" />
      </>}
      hair={<path d="M18.5,29 C16,17 24,13 30,14 L28,9 C32,10 34,11 35,13 C37,11 39,10 42,11 L40,14 C47,16 49,22 47.5,29 C45,26 44,23 43,21 C36,24 27,23 23,21 C22,24 20,26 18.5,29 Z" fill={hair} {...line} />}
    />
  );
}

export function Girl(props: AnimalProps) {
  const { tint } = props;
  const hair = color(tint, '#5a3825');
  const dress = color(tint, '#f26d85');
  return (
    <Figure
      {...props} child tone="brown" top={dress}
      back={<>
        {[13.5, 52.5].map((cx) => <circle key={cx} cx={cx} cy="23" r="7.5" fill={hair} {...line} />)}
      </>}
      clothes={<>
        <Legs color={SKIN.brown[tint]} shoe={color(tint, '#7c4fc4')} top={66} />
        <path d="M27,43 C24,46 23,52 17,70 Q33,75 49,70 C43,52 42,46 39,43 Z" fill={dress} {...line} />
        {[[27, 60], [38, 57], [33, 67], [24, 68], [42, 67]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.3" fill="#fdfaf3" />)}
      </>}
      hair={<>
        <path d="M18.5,31 C16,18 24,13 33,13 C42,13 50,18 47.5,31 C45,27 43,24 42,20 C36,24 26,25 22,23 C20,25 19,28 18.5,31 Z" fill={hair} {...line} />
        {[18.5, 47.5].map((cx) => <circle key={cx} cx={cx} cy="20" r="2.4" fill={color(tint, '#fbbf24')} {...line} strokeWidth="1.1" />)}
      </>}
    />
  );
}

export function Man(props: AnimalProps) {
  const { tint } = props;
  const hair = color(tint, '#2f2724');
  const shirt = color(tint, '#3da56b');
  return (
    <Figure
      {...props} tone="tan" top={shirt}
      clothes={<>
        <Legs color={color(tint, '#3f5578')} shoe={color(tint, '#6b4a34')} />
        <Torso color={shirt} />
        <path d="M29,44 L33,50 L37,44" {...line} strokeWidth="1.1" />
        {[54, 59].map((y) => <circle key={y} cx="33" cy={y} r="0.9" fill="#fdfaf3" />)}
        <path d="M22,64.5 L44,64.5" {...line} strokeWidth="2.2" />
      </>}
      hair={<path d="M19,28 C16,16 25,12 34,13 C44,12 50,19 47,28 C45.5,25 45,22 43,21 C39,19 34,22 27,21 C23,21 21,24 19,28 Z" fill={hair} {...line} />}
    />
  );
}

export function Woman(props: AnimalProps) {
  const { tint } = props;
  const hair = color(tint, '#e8ae3c');
  const top = color(tint, '#8b6fd0');
  return (
    <Figure
      {...props} tone="light" top={top}
      back={<path d="M33,11 C19,11 15,22 16,34 C17,43 12,47 13,53 C19,55 23,52 24,48 L42,48 C43,52 47,55 53,53 C54,47 49,43 50,34 C51,22 47,11 33,11 Z" fill={hair} {...line} />}
      clothes={<>
        <Legs color={SKIN.light[tint]} shoe={color(tint, '#c94a6a')} top={68} />
        <Torso color={top} bottom={60} />
        <path d="M22,59 L44,59 L49,71 Q33,74.5 17,71 Z" fill={color(tint, '#35506e')} {...line} />
      </>}
      hair={<path d="M18.5,32 C16,18 24,13 33,13 C43,13 50,19 47.5,32 C46,26 43,23 40,19 C36,24 27,26 22,25 C20,27 19,29 18.5,32 Z" fill={hair} {...line} />}
    />
  );
}

export function Grandfather(props: AnimalProps) {
  const { tint } = props;
  const hair = color(tint, '#d8d6d2');
  const shirt = color(tint, '#f1e6cc');
  return (
    <Figure
      {...props} tone="light" top={shirt} mouthY={39.7}
      clothes={<>
        <Legs color={color(tint, '#77675a')} shoe={color(tint, '#4a3426')} />
        <Torso color={shirt} />
        <path d="M27,43.5 C23,45 22,51 22,66 L31,66 L31,54 Z M39,43.5 C43,45 44,51 44,66 L35,66 L35,54 Z" fill={color(tint, '#a0522d')} {...line} />
        {/* ── Gehstock ── */}
        <path d="M54,79 L54,60 C54,55 47.5,55 47.5,60" {...line} strokeWidth="3.6" />
        <path d="M54,79 L54,60 C54,55 47.5,55 47.5,60" stroke={color(tint, '#b7804a')} strokeWidth="1.6" strokeLinecap="round" />
      </>}
      hair={<>
        <path d="M20,34 C14,31 15,21 21,19 C21,23 23,25 22,28 C21,30 21,32 20,34 Z M46,34 C52,31 51,21 45,19 C45,23 43,25 44,28 C45,30 45,32 46,34 Z" fill={hair} {...line} />
        <path d="M30,16 Q33,11 36,14" {...line} strokeWidth="1.1" />
      </>}
      front={<>
        <Glasses />
      </>}
      overMouth={<path transform="translate(0 -1.6)" d="M33,37 C30,35.5 26,37 25,40.5 C28,40 31,41 33,39 C35,41 38,40 41,40.5 C40,37 36,35.5 33,37 Z" fill={hair} {...line} strokeWidth="1.1" />}
    />
  );
}

export function Grandmother(props: AnimalProps) {
  const { tint } = props;
  const hair = color(tint, '#cfccd4');
  const cardigan = color(tint, '#2f9c98');
  // Unter Mütze und Hut verschwindet der Dutt, sonst ragt er oben heraus
  const headwear = useContext(WearContext).outfit?.head;
  const hatted = isHatted(headwear);
  return (
    <Figure
      {...props} tone="tan" top={cardigan}
      back={!hatted && <circle cx="33" cy="11" r="7.5" fill={hair} {...line} />}
      clothes={<>
        <Legs color={SKIN.tan[tint]} shoe={color(tint, '#5d4c42')} top={70} />
        <path d="M22,57 L44,57 L48,74 Q33,76.5 18,74 Z" fill={color(tint, '#8c5a7c')} {...line} />
        <Torso color={cardigan} bottom={61} />
        <path d="M29,43.5 L33,51 L37,43.5 Z" fill="#fdfaf3" {...line} strokeWidth="1" />
        {[54, 58].map((y) => <circle key={y} cx="33" cy={y} r="0.9" fill="#fdfaf3" />)}
      </>}
      hair={<path d="M18.5,32 C16,18 24,14 33,14 C42,14 50,18 47.5,32 C46,26 43,22 38,20 C36,22 34,22 33,20 C32,22 30,22 28,20 C23,22 20,26 18.5,32 Z" fill={hair} {...line} />}
      front={<Glasses />}
    />
  );
}
