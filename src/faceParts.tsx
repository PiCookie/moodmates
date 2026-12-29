// Die Gesichter happy, sad, angry und cold. Sie liegen über der Zeichnung und richten sich nach deren Augen und Mund
// (siehe anchors.ts), deshalb braucht nicht jede Art eigene. neutral und frozen zeichnet jede Art selbst.
import type { ReactNode } from 'react';
import { OUTLINE } from './shared';
import type { Mood } from './shared';
import type { Anchor } from './anchors';

const line = { stroke: OUTLINE, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const;

interface FaceProps {
  mood?: Mood;
  anchor?: Anchor;
  blinking?: boolean;
  /** Liegt über dem Mund, aber unter der Träne, etwa ein Schnurrbart */
  children?: ReactNode;
}

export function FaceLayer({ mood, anchor, blinking, children }: FaceProps) {
  if (!anchor || !mood || mood === 'neutral' || mood === 'frozen') return <>{children}</>;
  const { eyes, lens, mouth, darkEyes, ink = OUTLINE } = anchor;
  const bright = darkEyes ? '#fffaf2' : ink;
  // Von der Seite (ein Auge) liegt der Mund links vom Auge, dorthin zeigt auch die Braue
  const inward = (i: number) => (eyes.length === 1 ? -1 : i === 0 ? 1 : -1);
  const e = lens * 0.55;

  return (
    <g className="mm-face">
      {eyes.map(([x, y], i) => {
        const d = inward(i);
        const brow = lens * 0.65;
        return (
          <g key={x}>
            {mood === 'cold' && <path d={`M${x - d * lens * 0.6},${y - lens * 0.6} L${x + d * lens * 0.42},${y} L${x - d * lens * 0.6},${y + lens * 0.6}`}
              {...line} stroke={bright} strokeWidth="1.8" />}
            {mood === 'happy' && (blinking
              ? <path d={`M${x - e},${y} L${x + e},${y}`} {...line} stroke={bright} strokeWidth="1.6" />
              : <path d={`M${x - e},${y + 1} Q${x},${y - e - 0.8} ${x + e},${y + 1}`} {...line} stroke={bright} strokeWidth="1.6" />)}
            {mood === 'sad' && <path d={`M${x - d * brow},${y - lens * 0.85} L${x + d * brow * 0.8},${y - lens * 1.3}`} {...line} stroke={ink} strokeWidth="1.5" />}
            {mood === 'angry' && <path d={`M${x - d * brow},${y - lens * 1.4} L${x + d * brow},${y - lens * 0.7}`} {...line} stroke={ink} strokeWidth="2" />}
            {(mood === 'happy' || mood === 'cold') && (
              <ellipse cx={x - d * lens * 0.7} cy={y + lens * 1.1} rx={lens * 0.55} ry={lens * 0.35}
                fill={mood === 'happy' ? '#f4a0b0' : '#93c5fd'} opacity="0.65" />
            )}
          </g>
        );
      })}
      {mouth && <Mouth mood={mood} mouth={mouth} ink={ink} />}
      {children}
      {mood === 'sad' && <Tear x={eyes[0]![0] - 1} y={eyes[0]![1] + lens * 0.7} />}
    </g>
  );
}

function Tear({ x, y }: { x: number; y: number }) {
  return (
    <path d={`M${x},${y} C${x - 1.8},${y + 3} ${x - 2.3},${y + 4.5} ${x - 0.3},${y + 5} C${x + 1.9},${y + 5.2} ${x + 1.7},${y + 3} ${x},${y} Z`}
      fill="#7cc4fa" stroke={OUTLINE} strokeWidth="0.7" strokeLinejoin="round" />
  );
}

function Mouth({ mood, mouth: [x, y, half], ink }: { mood: Mood; mouth: [number, number, number]; ink: string }) {
  const w = Math.min(6, Math.max(2.5, half));
  if (mood === 'happy') {
    return (
      <path d={`M${x - w},${y - 1} Q${x},${y} ${x + w},${y - 1} Q${x + w * 0.8},${y + w} ${x},${y + w} Q${x - w * 0.8},${y + w} ${x - w},${y - 1} Z`}
        {...line} stroke={ink} fill="#f08a8a" strokeWidth="1.3" />
    );
  }
  if (mood === 'cold') {
    // Aufeinandergebissene Zähne in zwei Reihen: das Klappern unterscheidet Frieren von Wut
    const seams = [-w / 2, 0, w / 2].map((dx) => `M${x + dx},${y - 2.6} L${x + dx},${y + 2.6}`).join(' ');
    return (
      <>
        <rect x={x - w} y={y - 2.6} width={w * 2} height="5.2" rx="1.4" {...line} fill="#fff" strokeWidth="1.2" />
        <path d={`M${x - w},${y} L${x + w},${y} ${seams}`} {...line} strokeWidth="0.7" />
      </>
    );
  }
  return <path d={`M${x - w * 0.8},${y + 1.8} Q${x},${y - 2.2} ${x + w * 0.8},${y + 1.8}`} {...line} stroke={ink} strokeWidth="1.4" />;
}
