/**
 * Shared SVG building blocks for all animal components.
 *
 * Each helper renders its JSX only when the mood/condition applies —
 * callers just drop them in without wrapping conditionals.
 */

import { useContext } from 'react';
import type { ReactNode } from 'react';
import type { Look } from './shared';
import { OUTLINE } from './shared';
import { WearContext } from './wear';
import type { Anchor } from './anchors';
import { OutfitLayer } from './outfitParts';

// ─── SVG Wrapper ─────────────────────────────────────────────────────────────

interface SvgProps {
  size: number;
  shivering: boolean;
  ariaLabel: string;
  children: ReactNode;
  viewBoxWidth?: number;
}

export function PetSvg({ size, shivering, ariaLabel, children, viewBoxWidth = 66 }: SvgProps) {
  const { outfit, anchor, sweating } = useContext(WearContext);
  return (
    <svg
      width={Math.round(size * (viewBoxWidth / 66))}
      height={Math.round(size * (88 / 66))}
      viewBox={`0 0 ${viewBoxWidth} 88`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={shivering ? 'mm-shiver' : undefined}
      // Ohren, Schnauzen und Flossen ragen bei manchen Tieren knapp über die viewBox hinaus; sie dürfen nicht
      // abgeschnitten werden. Größe und Abstände bleiben dadurch unverändert.
      style={{ overflow: 'visible' }}
      role="img"
      aria-label={ariaLabel}
    >
      {children}
      <OutfitLayer outfit={outfit} anchor={anchor} />
      {sweating && <PetSweat anchor={anchor} />}
    </svg>
  );
}

// ─── Shadow ──────────────────────────────────────────────────────────────────

export function PetShadow({ cx = 32 }: { cx?: number }) {
  return <ellipse cx={cx} cy="86" rx="16" ry="2" fill="rgba(0,0,0,0.15)" />;
}

// ─── Icicles (frozen) ────────────────────────────────────────────────────────
// leftX/rightX: x of left edge of outer icicles; center icicle is always at x=29–37

interface IciclesProps {
  mood: Look;
  y?: number;     // top y of icicles (default 73)
  leftX?: number; // default 19
  rightX?: number;// default 41
}

export function PetIcicles({ mood, y = 73, leftX = 19, rightX = 41 }: IciclesProps) {
  const on = useContext(WearContext).effects?.includes('icicles');
  if (mood !== 'frozen' && !on) return null;
  const b  = y + 10;  // short icicle bottom
  const bl = y + 12;  // center icicle bottom (taller)
  const lm = leftX  + 3;
  const rm = rightX + 3;
  return (
    <>
      <polygon points={`${leftX},${y} ${leftX+6},${y} ${lm},${b}`}   fill="#93c5fd" />
      <polygon points={`29,${y} 37,${y} 33,${bl}`}                   fill="#bfdbfe" />
      <polygon points={`${rightX},${y} ${rightX+6},${y} ${rm},${b}`} fill="#93c5fd" />
    </>
  );
}

// ─── Sun (warm) ──────────────────────────────────────────────────────────────
// Default right-corner position (cx=58, cy=12).
// Pass cx/cy to reposition — e.g. Lion uses cx=8, cy=10 (left corner, mane blocks right).

export function PetSun({ mood, cx = 58, cy = 12 }: { mood: Look; cx?: number; cy?: number }) {
  const on = useContext(WearContext).effects?.includes('sun');
  if (mood !== 'warm' && !on) return null;
  return (
    <g opacity="0.9">
      <circle cx={cx}   cy={cy}   r="5"  fill="#fbbf24" />
      <line x1={cx}     y1={cy-8} x2={cx}     y2={cy-10}  stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1={cx+6}   y1={cy-5} x2={cx+8}   y2={cy-6.6} stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1={cx+8}   y1={cy+1} x2={cx+8}   y2={cy+1}   stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1={cx+6}   y1={cy+6} x2={cx+8}   y2={cy+8}   stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1={cx-6}   y1={cy-5} x2={cx-8}   y2={cy-6.6} stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

// ─── Schweißtropfen ──────────────────────────────────────────────────────────
// Sitzt an der Schläfe, ausgerichtet an den Augen der jeweiligen Zeichnung. Liegt über der ganzen Figur,
// deshalb zeichnet ihn PetSvg und nicht die einzelne Zeichnung.

function PetSweat({ anchor }: { anchor?: Anchor }) {
  if (!anchor) return null;
  const [[ex, ey]] = anchor.eyes;
  // Auf der Stirn, über dem linken Auge. Wo dort keine Stirn ist, legt der Anker die Stelle selbst fest.
  const [x, y] = anchor.sweat ?? [ex - 1.5, ey - anchor.lens - 5];
  return (
    <path
      className="mm-sweat"
      d={`M${x},${y - 5} C${x + 1.5},${y - 2} ${x + 3},${y - 0.5} ${x + 3},${y + 1.5} A3 3 0 1 1 ${x - 3},${y + 1.5} C${x - 3},${y - 0.5} ${x - 1.5},${y - 2} ${x},${y - 5} Z`}
      fill="#7cc4fa"
      stroke={OUTLINE}
      strokeWidth="1"
      strokeLinejoin="round"
    />
  );
}

// ─── Snowflakes (cold + frozen) ───────────────────────────────────────────────
// Primary (left): larger, brighter. Secondary (right): smaller, dimmer.
// A snowflake centered at (cx,cy) has 4 arms: vertical, horizontal, two diagonals.

interface SnowflakeCenter { x: number; y: number }

function Snowflake({ cx, cy, r, diag, strokeWidth, opacity, color }: {
  cx: number; cy: number; r: number; diag: number;
  strokeWidth: number; opacity: number; color: string;
}) {
  return (
    <g stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" opacity={opacity}>
      <line x1={cx}        y1={cy - r}    x2={cx}        y2={cy + r}    />
      <line x1={cx - r}    y1={cy}        x2={cx + r}    y2={cy}        />
      <line x1={cx - diag} y1={cy - diag} x2={cx + diag} y2={cy + diag} />
      <line x1={cx + diag} y1={cy - diag} x2={cx - diag} y2={cy + diag} />
    </g>
  );
}

interface SnowflakesProps {
  mood: Look;
  left: SnowflakeCenter;
  right?: SnowflakeCenter;
}

export function PetSnowflakes({ mood, left, right }: SnowflakesProps) {
  const on = useContext(WearContext).effects?.includes('snow');
  if (mood !== 'cold' && mood !== 'frozen' && !on) return null;
  return (
    <>
      <Snowflake cx={left.x} cy={left.y} r={4} diag={2.6} strokeWidth={1.2} opacity={0.75} color="#93c5fd" />
      {right && (
        <Snowflake cx={right.x} cy={right.y} r={3} diag={1.9} strokeWidth={1} opacity={0.55} color="#bfdbfe" />
      )}
    </>
  );
}

// ─── Scarf ───────────────────────────────────────────────────
// small=true: thinner scarf (height=9, rx=4.5, knotR=5) for turtle/capybara.

interface ScarfProps {
  mood?: Look;
  x: number;
  y: number;
  width: number;
  knotCx: number;
  knotCy: number;
  small?: boolean;
}

export function PetScarf({ x, y, width, knotCx, knotCy, small = false }: ScarfProps) {
  // Den Schal trägt ein Tier nur, wenn man ihn ihm anzieht; keine Stimmung tut das von sich aus.
  const on = useContext(WearContext).outfit?.neck === 'scarf';
  if (!on) return null;
  const h     = small ? 9   : 10;
  const rx    = small ? 4.5 : 5;
  const knotR = small ? 5   : 6;
  return (
    <>
      <rect x={x} y={y} width={width} height={h} rx={rx} fill="#ef4444" />
      <rect x={x} y={y + 4} width={width} height="3" rx="1.5" fill="#dc2626" opacity="0.3" />
      <circle cx={knotCx} cy={knotCy} r={knotR}   fill="#ef4444" />
      <circle cx={knotCx} cy={knotCy} r={knotR - 2.5} fill="#dc2626" opacity="0.35" />
    </>
  );
}

// ─── Cheek Blush ─────────────────────────────────────────────────────────────

interface BlushProps {
  mood: Look;
  leftCx: number;
  rightCx: number;
  cy: number;
  rx?: number;
  ry?: number;
}

export function PetBlush({ mood, leftCx, rightCx, cy, rx = 7, ry = 4 }: BlushProps) {
  if (mood !== 'warm' && mood !== 'cold' && mood !== 'frozen') return null;
  const fill    = mood === 'warm' ? '#fca5a5' : '#93c5fd';
  const opacity = mood === 'warm' ? 0.5       : 0.4;
  return (
    <>
      <ellipse cx={leftCx}  cy={cy} rx={rx} ry={ry} fill={fill} opacity={opacity} />
      <ellipse cx={rightCx} cy={cy} rx={rx} ry={ry} fill={fill} opacity={opacity} />
    </>
  );
}

// ─── Frozen X-eyes ────────────────────────────────────────────────────────────
// Each eye is described by a bounding box {l, t, r, b}; two crossing lines are drawn inside it.

interface EyeBox { l: number; t: number; r: number; b: number }

export function PetFrozenEyes({ mood, leftBox, rightBox }: {
  mood: Look;
  leftBox: EyeBox;
  rightBox: EyeBox;
}) {
  if (mood !== 'frozen') return null;
  return (
    <>
      <line x1={leftBox.l}  y1={leftBox.t}  x2={leftBox.r}  y2={leftBox.b}  stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
      <line x1={leftBox.r}  y1={leftBox.t}  x2={leftBox.l}  y2={leftBox.b}  stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
      <line x1={rightBox.l} y1={rightBox.t} x2={rightBox.r} y2={rightBox.b} stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
      <line x1={rightBox.r} y1={rightBox.t} x2={rightBox.l} y2={rightBox.b} stroke={OUTLINE} strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}

// ─── Worried Eyebrows (cold) ─────────────────────────────────────────────────
// Two slanted brow lines — inner end lower than outer end = worried look.

interface BrowLine { x1: number; y1: number; x2: number; y2: number }

export function PetWorriedBrows({ mood, leftBrow, rightBrow }: {
  mood: Look;
  leftBrow: BrowLine;
  rightBrow: BrowLine;
}) {
  if (mood !== 'cold') return null;
  return (
    <>
      <line x1={leftBrow.x1}  y1={leftBrow.y1}  x2={leftBrow.x2}  y2={leftBrow.y2}  stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
      <line x1={rightBrow.x1} y1={rightBrow.y1} x2={rightBrow.x2} y2={rightBrow.y2} stroke={OUTLINE} strokeWidth="1.5" strokeLinecap="round" />
    </>
  );
}
