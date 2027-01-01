/**
 * Shared SVG building blocks for all animal components.
 *
 * Each helper renders its JSX only when the mood/condition applies —
 * callers just drop them in without wrapping conditionals.
 */

import { useContext } from 'react';
import type { ReactNode } from 'react';
import type { Mood } from './shared';
import { OUTLINE } from './shared';
import { WearContext } from './wear';
import { FaceLayer } from './faceParts';
import type { Anchor } from './anchors';
import { OutfitLayer } from './outfitParts';
import { isHatted } from './outfit';

// ─── SVG Wrapper ─────────────────────────────────────────────────────────────

interface SvgProps {
  /** Was über dem Mund der Stimmungen liegen muss, etwa ein Schnurrbart */
  overFace?: ReactNode;
  /** Was noch vor der Kleidung liegen muss, etwa ein Stoßzahn vor der Brille */
  overWear?: ReactNode;
  size: number;
  ariaLabel: string;
  children: ReactNode;
  viewBoxWidth?: number;
}

export function PetSvg({ size, ariaLabel, children, viewBoxWidth = 66, overFace, overWear }: SvgProps) {
  const { outfit, effects, anchor, shivering, swaying, mood, blinking } = useContext(WearContext);
  return (
    <svg
      width={Math.round(size * (viewBoxWidth / 66))}
      height={Math.round(size * (88 / 66))}
      viewBox={`0 0 ${viewBoxWidth} 88`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={shivering ? 'mm-shiver' : swaying ? 'mm-sway' : undefined}
      // Ohren, Schnauzen und Flossen ragen bei manchen Tieren knapp über die viewBox hinaus; sie dürfen nicht
      // abgeschnitten werden. Größe und Abstände bleiben dadurch unverändert.
      style={{ overflow: 'visible' }}
      role="img"
      aria-label={ariaLabel}
    >
      {children}
      <FaceLayer mood={mood} anchor={anchor} blinking={blinking}>{overFace}</FaceLayer>
      <OutfitLayer outfit={outfit} anchor={anchor} />
      {overWear}
      {effects?.includes('sweat') && <PetSweat anchor={anchor} hatted={isHatted(outfit?.head)} />}
      {effects?.includes('fog') && <PetFog width={viewBoxWidth} />}
      {effects?.includes('rain') && <PetRain width={viewBoxWidth} />}
      {effects?.includes('wind') && <PetWind width={viewBoxWidth} />}
      {effects?.includes('storm') && <PetStorm />}
    </svg>
  );
}

// ─── Regen, Nebel, Wind und Gewitter ─────────────────────────────────────────────────────────
// Was rechts steht, richtet sich nach der Breite der viewBox, damit es auch breite Zeichnungen einrahmt.

// Tropfen rund um die Figur: [x, y], ab der Mitte zählt x vom rechten Rand
const RAIN_DROPS: [number, number][] = [[7, 6], [20, 2], [50, 4], [61, 14], [4, 24], [60, 34], [8, 46], [3, 66], [62, 72], [13, 12], [55, 24], [64, 52]];

function PetRain({ width }: { width: number }) {
  return (
    <g className="mm-rain" stroke="#60a5fa" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
      {RAIN_DROPS.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x > 33 ? x + width - 66 : x},${y} l-1.6,4.4`} />)}
    </g>
  );
}

// Drei Schwaden vor den Beinen: Höhe, Anfang, Ende und Deckkraft
const FOG_BANDS = [[58, 2, 62, 0.75], [68, 8, 66, 0.85], [78, 0, 60, 0.9]] as const;

function PetFog({ width }: { width: number }) {
  return (
    <g className="mm-fog" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" fill="none">
      {FOG_BANDS.map(([y, from, to, opacity]) => {
        const wave = (to + width - 66 - from) / 5;
        return <path key={y} d={`M${from},${y} q${wave / 2},-3 ${wave},0 t${wave},0 t${wave},0 t${wave},0 t${wave},0`} opacity={opacity} />;
      })}
    </g>
  );
}

// Böen als Linien, dazu Blätter: [x, y, Drehung, Farbe]
const GUSTS_LEFT = 'M0,20 h13 c5,0 5,-7 0,-6 M1,62 h9';
const GUSTS_RIGHT = 'M50,66 h10 c5,0 5,-6 1,-5';
const LEAVES: [number, number, number, string][] = [[4, 30, -25, '#f59e0b'], [54, 12, 35, '#84cc16'], [58, 50, -15, '#ea580c'], [2, 75, 20, '#84cc16']];

function PetWind({ width }: { width: number }) {
  const right = width - 66;
  const gust = { stroke: '#94a3b8', strokeWidth: 1.6, strokeLinecap: 'round', fill: 'none' } as const;
  return (
    <g className="mm-wind">
      <path d={GUSTS_LEFT} {...gust} />
      <path d={GUSTS_RIGHT} transform={`translate(${right} 0)`} {...gust} />
      {LEAVES.map(([x, y, turn, color]) => (
        <path key={`${x}-${y}`} d="M0,0 C2,-3.5 6,-3.5 8,0 C6,3.5 2,3.5 0,0 Z" transform={`translate(${x > 33 ? x + right : x} ${y}) rotate(${turn})`}
          fill={color} stroke={OUTLINE} strokeWidth="0.8" strokeLinejoin="round" />
      ))}
    </g>
  );
}

// Dunkle Wolke mit Blitz oben links; den Regen bringt das Wetter "storm" selbst mit
function PetStorm() {
  return (
    <g className="mm-storm" stroke={OUTLINE} strokeLinejoin="round">
      <path d="M3,12 C-2,12 -2,5 4,5 C4,-1 13,-2 15,3 C19,0 26,3 23,7 C27,8 26,12 22,12 Z" transform="translate(0 1) scale(0.95)" fill="#64748b" strokeWidth="1.47" />
      <path d="M11,12 L6,20 L10,20 L8,27 L16,17 L12,17 L15,12 Z" fill="#facc15" strokeWidth="1.2" />
    </g>
  );
}

// ─── Shadow ──────────────────────────────────────────────────────────────────

export function PetShadow({ cx = 32 }: { cx?: number }) {
  return <ellipse cx={cx} cy="86" rx="16" ry="2" fill="rgba(0,0,0,0.15)" />;
}

// ─── Icicles (Extra) ────────────────────────────────────────────────────────
// leftX/rightX: x of left edge of outer icicles; center icicle is always at x=29–37

interface IciclesProps {
  y?: number;     // top y of icicles (default 73)
  leftX?: number; // default 19
  rightX?: number;// default 41
}

export function PetIcicles({ y = 73, leftX = 19, rightX = 41 }: IciclesProps) {
  const on = useContext(WearContext).effects?.includes('icicles');
  if (!on) return null;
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

// ─── Sun (Wetter) ──────────────────────────────────────────────────────────────
// Default right-corner position (cx=58, cy=12).
// Pass cx/cy to reposition — e.g. Lion uses cx=8, cy=10 (left corner, mane blocks right).

export function PetSun({ cx = 58, cy = 12 }: { cx?: number; cy?: number }) {
  const on = useContext(WearContext).effects?.includes('sun');
  if (!on) return null;
  return (
    <g opacity="0.9">
      <circle cx={cx}   cy={cy}   r="5"  fill="#fbbf24" />
      <line x1={cx}     y1={cy-8} x2={cx}     y2={cy-10}  stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1={cx+6}   y1={cy-5} x2={cx+8}   y2={cy-6.6} stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1={cx+8}   y1={cy}   x2={cx+10}  y2={cy}     stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1={cx+6}   y1={cy+6} x2={cx+8}   y2={cy+8}   stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1={cx-6}   y1={cy-5} x2={cx-8}   y2={cy-6.6} stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

// ─── Schweißtropfen ──────────────────────────────────────────────────────────
// Sitzt an der Schläfe, ausgerichtet an den Augen der jeweiligen Zeichnung. Liegt über der ganzen Figur,
// deshalb zeichnet ihn PetSvg und nicht die einzelne Zeichnung.

function PetSweat({ anchor, hatted }: { anchor?: Anchor; hatted: boolean }) {
  if (!anchor) return null;
  const [[ex, ey]] = anchor.eyes;
  // Auf der Stirn, über dem linken Auge. Wo dort keine Stirn ist, legt der Anker die Stelle selbst fest.
  // Unter Hut oder Mütze ist die Stirn verdeckt: dann läuft der Tropfen seitlich neben dem Gesicht herab.
  const [x, y] = hatted
    ? [ex - anchor.lens - 5, ey + anchor.lens + 2]
    : anchor.sweat ?? [ex - 1.5, ey - anchor.lens - 5];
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
  left: SnowflakeCenter;
  right?: SnowflakeCenter;
}

export function PetSnowflakes({ left, right }: SnowflakesProps) {
  const on = useContext(WearContext).effects?.includes('snow');
  if (!on) return null;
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
// small=true: thinner scarf (height=9) for turtle/capybara.

interface ScarfProps {
  x: number;
  y: number;
  width: number;
  /** Stelle, an der das lose Ende mit den Fransen über das Band hängt */
  knotCx: number;
  knotCy: number;
  small?: boolean;
  /** Schmales Band, wo zwischen Mund und Armen kein Platz für den normalen Schal ist */
  thin?: boolean;
  /** Um wie viel Grad der ganze Schal gedreht wird; das lose Ende hängt trotzdem nach unten */
  turned?: number;
  /** Eigene Farbe und Streifenfarbe, wo sich der rote Schal nicht von der Figur abhebt */
  color?: string;
  shade?: string;
}

export function PetScarf({ x, y, width, knotCx, knotCy, small = false, thin = false, turned = 0, color = '#ef4444', shade = '#dc2626' }: ScarfProps) {
  // Den Schal trägt ein Tier nur, wenn man ihn ihm anzieht; keine Stimmung tut das von sich aus.
  const on = useContext(WearContext).outfit?.neck === 'scarf';
  if (!on) return null;
  const h    = thin ? 5.5  : small ? 9   : 10;
  const rx   = thin ? 2.75 : small ? 4.5 : 5;
  const wide = thin ? 4    : small ? 6   : 6.6;
  const drop = thin ? 4.5  : small ? 7   : 8;
  const edge = { stroke: OUTLINE, strokeWidth: 1.4 };
  // Das Ende schwingt zu der Seite aus, auf der es am Band sitzt.
  const side = knotCx >= x + width / 2 ? 1 : -1;
  const endX = knotCx + 2 * side;
  const endY = knotCy + drop;
  const tail = `M${knotCx - side},${knotCy - 2} C${knotCx + side},${knotCy + 1} ${knotCx + 1.8 * side},${knotCy + drop / 2} ${endX},${endY}`;
  const reach = wide * 0.4;
  const fringe = [-1, 0, 1]
    .map((i) => `M${endX + i * reach * 0.8},${endY + wide / 2 + 0.3} L${endX + i * reach * 1.15},${endY + wide / 2 + 3}`)
    .join(' ');
  const round = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <>
      <rect x={x} y={y} width={width} height={h} rx={rx} fill={color} {...edge} />
      <rect x={x} y={y + h * 0.45} width={width} height={h * 0.3} rx={h * 0.15} fill={shade} opacity="0.3" />
      <g transform={turned ? `rotate(${-turned} ${knotCx} ${knotCy})` : undefined}>
        <path d={fringe} stroke={OUTLINE} strokeWidth="2.6" {...round} />
        <path d={fringe} stroke={color} strokeWidth="1" {...round} />
        <path d={tail} stroke={OUTLINE} strokeWidth={wide + 2.8} {...round} />
        <path d={tail} stroke={color} strokeWidth={wide} {...round} />
        <path d={tail} stroke={shade} strokeWidth={wide * 0.3} opacity="0.45" {...round} />
      </g>
    </>
  );
}

/**
 * Schal für Tiere ohne Hals: ein Band, das der Körperform folgt, mit flatterndem Fransenende.
 * `band` ist die Mittellinie um den Körper, `tail` die des losen Endes, `fringe` die Fransen.
 * Ohne `band` ist nur das lose Ende zu sehen.
 */
export function PetWrapScarf({ band, tail, fringe }: { band?: string; tail: string; fringe: string }) {
  const on = useContext(WearContext).outfit?.neck === 'scarf';
  if (!on) return null;
  const round = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <>
      <path d={fringe} stroke={OUTLINE} strokeWidth="3" {...round} />
      <path d={fringe} stroke="#ef4444" strokeWidth="1.2" {...round} />
      {[tail, band].filter((d) => d !== undefined).map((d) => (
        <g key={d}>
          <path d={d} stroke={OUTLINE} strokeWidth="9.4" {...round} />
          <path d={d} stroke="#ef4444" strokeWidth="6.6" {...round} />
          <path d={d} stroke="#dc2626" strokeWidth="2" opacity="0.45" {...round} />
        </g>
      ))}
    </>
  );
}

// ─── Cheek Blush ─────────────────────────────────────────────────────────────

interface BlushProps {
  mood: Mood;
  leftCx: number;
  rightCx: number;
  cy: number;
  rx?: number;
  ry?: number;
}

export function PetBlush({ mood, leftCx, rightCx, cy, rx = 7, ry = 4 }: BlushProps) {
  const warm = useContext(WearContext).warm;
  // Frierende Gesichter haben blaue Wangen, warmes Wetter macht sie rot
  const chilly = mood === 'frozen';
  // Die übrigen Gesichter bringen ihre Wangen selbst mit (faceParts.tsx)
  if (mood !== 'neutral' && !chilly) return null;
  if (!chilly && !warm) return null;
  const fill    = chilly ? '#93c5fd' : '#fca5a5';
  const opacity = chilly ? 0.4       : 0.5;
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
  mood: Mood;
  leftBox: EyeBox;
  rightBox: EyeBox;
}) {
  const { anchor } = useContext(WearContext);
  if (mood !== 'frozen') return null;
  return (
    <>
      {[leftBox, rightBox].map((box, i) => {
        // Die Kästen der Zeichnungen sind teils viel größer als die Augen: das X richtet sich nach dem Auge
        const max = anchor ? Math.max(2.5, anchor.lens * 0.75) : Infinity;
        // Nur zu große Kästen werden auf das Auge gesetzt. Passende bleiben, wo sie sind: manche Zeichnungen
        // verschieben ihren Kopf als Gruppe, dort gelten die Augenpositionen aus anchors.ts nicht
        const oversized = (box.r - box.l) / 2 > max;
        const eye = oversized && anchor?.eyes.length === 2 ? anchor.eyes[i] : undefined;
        const [x, y] = eye ?? [(box.l + box.r) / 2, (box.t + box.b) / 2];
        const w = Math.min((box.r - box.l) / 2, max);
        const h = Math.min((box.b - box.t) / 2, max);
        return (
          <path key={i} d={`M${x - w},${y - h} L${x + w},${y + h} M${x + w},${y - h} L${x - w},${y + h}`}
            stroke={anchor?.ink ?? OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
        );
      })}
    </>
  );
}
