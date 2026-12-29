// Kopfbedeckungen und Brillen. Sie liegen über der fertigen Zeichnung.
import type { Anchor } from './anchors';
import type { Outfit } from './outfit';
import { OUTLINE } from './shared';

const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

function Head({ item, head }: { item: NonNullable<Outfit['head']>; head: Anchor['head'] }) {
  const { x, y, w } = head;
  const r = w / 2;
  if (item === 'beanie') {
    // Wo viel Haar zu verdecken ist, bekommt die Mütze eigene Maße
    const fit = head.beanie ?? { y: head.capY ?? y, w, height: 17 };
    const b = fit.y + 7;
    const half = fit.w / 2;
    return (
      <>
        <path d={`M${x - half + 1},${b} C${x - half + 1},${b - fit.height} ${x + half - 1},${b - fit.height} ${x + half - 1},${b} Z`} fill="#3b82f6" {...line} />
        <rect x={x - half - 1} y={b - 3} width={fit.w + 2} height="6" rx="3" fill="#2563eb" {...line} />
        <circle cx={x} cy={b - fit.height + 3} r="3.6" fill="#f5f5f4" {...line} />
      </>
    );
  }
  if (item === 'hat') {
    const fit = head.hat ?? { y: head.capY ?? y, w, height: 14 };
    const b = fit.y + 5;
    const half = fit.w / 2;
    return (
      <>
        <ellipse cx={x} cy={b} rx={half + 6} ry="3.6" fill="#e9c46a" {...line} />
        <path d={`M${x - half + 3},${b} C${x - half + 3},${b - fit.height} ${x + half - 3},${b - fit.height} ${x + half - 3},${b} Q${x},${b + 3} ${x - half + 3},${b} Z`} fill="#f2d488" {...line} />
        <path d={`M${x - half + 3.6},${b - 3} Q${x},${b} ${x + half - 3.6},${b - 3}`} stroke="#c2561f" strokeWidth="2.6" fill="none" />
      </>
    );
  }
  if (item === 'chef-hat') {
    // Sitzt wie die Mütze: derselbe untere Rand, oben die bauschige Haube. Die Haube hat eine Mindestbreite,
    // damit sie auf schmalen Köpfen nicht spitz wird; das Band bleibt so breit wie der Kopf.
    const fit = head.beanie ?? { y: head.capY ?? y, w, height: 17 };
    const b = fit.y + 10 - (head.chefLift ?? 0);
    const base = fit.w / 2 - 1;
    const half = head.chefBand ?? base;
    const t = b - 10;
    const p = head.chefPuff ?? Math.max(base, 13);
    return (
      <>
        <path
          d={`M${x - half + 1},${t + 1} C${x - p - 8},${t - 1} ${x - p - 5},${t - 14} ${x - p + 5},${t - 11} C${x - p + 3},${t - 23} ${x + p - 3},${t - 23} ${x + p - 5},${t - 11} C${x + p + 5},${t - 14} ${x + p + 8},${t - 1} ${x + half - 1},${t + 1} Z`}
          fill="#fafaf9" {...line}
        />
        <rect x={x - half} y={t} width={half * 2} height="10" rx="2" fill="#fafaf9" {...line} />
        <path d={`M${x - half / 2},${t + 3} v4 M${x},${t + 3} v4 M${x + half / 2},${t + 3} v4`} stroke="#d6d3d1" strokeWidth="1.2" strokeLinecap="round" />
      </>
    );
  }
  if (item === 'crown') {
    const b = y + 3;
    return (
      <>
        <path d={`M${x - 10},${b} L${x - 12},${b - 12} L${x - 5},${b - 6} L${x},${b - 14} L${x + 5},${b - 6} L${x + 12},${b - 12} L${x + 10},${b} Z`} fill="#fbbf24" {...line} />
        <circle cx={x} cy={b - 3.5} r="1.8" fill="#ef4444" />
      </>
    );
  }
  // Die Schleife sitzt sonst seitlich am Kopf
  const [bx, by] = head.bow ?? [x + r - 2, y + 5];
  return (
    <>
      <path d={`M${bx},${by} L${bx - 9},${by - 6} Q${bx - 11},${by} ${bx - 9},${by + 6} Z M${bx},${by} L${bx + 9},${by - 6} Q${bx + 11},${by} ${bx + 9},${by + 6} Z`} fill="#ec4899" {...line} />
      <circle cx={bx} cy={by} r="2.8" fill="#db2777" {...line} />
    </>
  );
}

interface EyesProps {
  item: NonNullable<Outfit['eyes']>;
  eyes: Anchor['eyes'];
  lens: number;
  temples?: boolean;
  /** Farbe des Gestells, hell auf dunklem Grund */
  frame?: string;
}

function Eyes({ item, eyes, lens, temples = true, frame = OUTLINE }: EyesProps) {
  const rim = { ...line, stroke: frame };
  const dark = item === 'sunglasses';
  const [first] = eyes;
  const last = eyes[eyes.length - 1];
  return (
    <>
      {/* Bügel und Steg */}
      {temples && <path d={`M${first[0] - lens},${first[1]} l-4,-1`} {...rim} fill="none" />}
      {eyes.length > 1 && (
        <path
          d={`${temples ? `M${last[0] + lens},${last[1]} l4,-1 ` : ''}M${first[0] + lens},${first[1] - 0.5} Q${(first[0] + last[0]) / 2},${first[1] - 3} ${last[0] - lens},${last[1] - 0.5}`}
          {...rim} fill="none"
        />
      )}
      {eyes.map(([x, y]) => (dark ? (
        <g key={x}>
          <rect x={x - lens} y={y - lens * 0.85} width={lens * 2} height={lens * 1.7} rx={lens * 0.7} fill={OUTLINE} {...rim} />
          <rect x={x - lens + 2} y={y - lens * 0.85 + 2} width="4" height="3" rx="1" fill="white" opacity="0.22" />
        </g>
      ) : (
        <circle key={x} cx={x} cy={y} r={lens} fill="#cfe8ff" fillOpacity="0.25" {...rim} strokeWidth="1.7" />
      )))}
    </>
  );
}

function Hand({ item, at, micTilt = 22, umbrellaTilt, umbrellaShift = 0, scale = 1 }: { scale?: number; item: NonNullable<Outfit['hand']>; at: [number, number]; micTilt?: number; umbrellaTilt?: number; umbrellaShift?: number }) {
  const [x, y] = at;
  // Zur Seite, auf der er es hält: das Mikrofon neigt sich zum Gesicht, der Schirm davon weg
  const side = x < 33 ? -1 : 1;
  // Zwischen den Vorderpfoten sitzender Tiere: das Mikrofon steht gerade, der Schirm reicht weiter zur Seite
  const central = x === 33;
  if (item === 'knitting') {
    // Ein Wollknäuel zwischen den Pfoten, darin zwei Nadeln über Kreuz und ein loses Fadenende
    const needle = (d: string) => (
      <>
        <path d={d} stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" />
        <path d={d} stroke="#e7b76a" strokeWidth="1.2" strokeLinecap="round" />
      </>
    );
    return (
      <g transform={scale === 1 ? undefined : `translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`}>
        {needle(`M${x - 13},${y - 16} L${x + 5},${y + 2}`)}
        {needle(`M${x + 13},${y - 16} L${x - 5},${y + 2}`)}
        <circle cx={x - 13.3} cy={y - 16.3} r="1.9" fill="#e7b76a" {...line} strokeWidth="1.2" />
        <circle cx={x + 13.3} cy={y - 16.3} r="1.9" fill="#e7b76a" {...line} strokeWidth="1.2" />
        <circle cx={x} cy={y - 1} r="8.5" fill="#e11d48" {...line} />
        <path d={`M${x - 6.8},${y - 2.7} Q${x},${y - 8.6} ${x + 6},${y - 4.4} M${x - 6},${y + 2.4} Q${x + 0.9},${y - 2.7} ${x + 6.8},${y + 1.6} M${x - 1.7},${y + 5.8} Q${x + 2.6},${y + 2.4} ${x + 5.1},${y + 4.1}`} stroke="#fda4af" strokeWidth="0.9" fill="none" strokeLinecap="round" />
        <path d={`M${x + 6},${y + 5} q5,5 -1,8 q-4,2 1,4`} stroke="#e11d48" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (item === 'microphone') {
    return (
      <g transform={`rotate(${central ? 0 : -micTilt * side} ${x} ${y})`}>
        <rect x={x - 1.9} y={y - 6} width="3.8" height="14" rx="1.9" fill="#4b4b55" {...line} />
        <circle cx={x} cy={y - 14} r="5" fill="#a8a29e" {...line} />
        <path d={`M${x - 3.6},${y - 16} h7.2 M${x - 4.2},${y - 13} h8.4`} stroke={OUTLINE} strokeWidth="0.7" />
        <rect x={x - 4.5} y={y - 9.5} width="9" height="7" rx="1.5" fill="#f97316" {...line} />
        <circle cx={x} cy={y - 6} r="1.6" fill="#fff7ed" />
      </g>
    );
  }
  // Der Schirm steht etwas weiter außen und ragt über den Kopf, damit er das Gesicht frei lässt
  const own = umbrellaTilt !== undefined;
  const gx = (own ? x : x + 5 * side) + umbrellaShift;
  const top = y - (central || own ? 52 : 46);
  return (
    <g transform={`rotate(${umbrellaTilt ?? (central ? 27 : 19) * side} ${gx} ${y})`}>
      <path d={`M${gx},${top} V${y + 6} q0,4 ${-3.5 * (own ? -1 : side)},3`} {...line} strokeWidth="2" fill="none" />
      <path
        d={`M${gx - 19},${top + 3} C${gx - 19},${top - 19} ${gx + 19},${top - 19} ${gx + 19},${top + 3} Q${gx + 12.7},${top - 1} ${gx + 6.3},${top + 3} Q${gx},${top - 1} ${gx - 6.3},${top + 3} Q${gx - 12.7},${top - 1} ${gx - 19},${top + 3} Z`}
        fill="#14b8a6" {...line}
      />
      <path d={`M${gx},${top - 12} C${gx - 7},${top - 8} ${gx - 6},${top} ${gx - 6.3},${top + 3} Q${gx},${top - 1} ${gx + 6.3},${top + 3} C${gx + 6},${top} ${gx + 7},${top - 8} ${gx},${top - 12} Z`} fill="#5eead4" {...line} strokeWidth="1" />
      <path d={`M${gx},${top - 12} v-3`} {...line} />
    </g>
  );
}

export function OutfitLayer({ outfit, anchor }: { outfit?: Outfit; anchor?: Anchor }) {
  if (!outfit || !anchor) return null;
  return (
    <>
      {outfit.eyes && <Eyes item={outfit.eyes} eyes={anchor.eyes} lens={anchor.lens} temples={anchor.temples} frame={anchor.ink} />}
      {outfit.head && <Head item={outfit.head} head={anchor.head} />}
      {outfit.hand && anchor.hand && <Hand item={outfit.hand} at={(outfit.hand === 'umbrella' ? anchor.umbrella : outfit.hand === 'knitting' ? anchor.knitting : undefined) ?? anchor.hand} micTilt={anchor.micTilt} umbrellaTilt={anchor.umbrellaTilt} umbrellaShift={anchor.umbrellaShift} scale={anchor.knittingScale} />}
    </>
  );
}
