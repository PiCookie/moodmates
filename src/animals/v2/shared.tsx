// Gemeinsames für die v2-Zeichnungen: Umrisslinie, Gesicht (Augen, Brille, Brauen, Mund) und Zehennägel.
import type { Look } from '../../shared';
import { OUTLINE } from '../../shared';
import { PetSunglasses, PetFrozenEyes, PetWorriedBrows } from '../../petParts';

export const line = { stroke: OUTLINE, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const IVORY = '#f8f1de';

interface FaceProps {
  mood: Look;
  blinking: boolean;
  /** Höhe der Augen und Abstand jedes Auges von der Mitte (x = 33). */
  eyeY: number;
  eyeDx: number;
  /** Höhe der Mundwinkel. */
  mouthY: number;
  /** `false`, wenn die Zeichnung ihr Maul selbst mitbringt. */
  mouth?: boolean;
}

export function Face({ mood, blinking, eyeY, eyeDx, mouthY, mouth = true }: FaceProps) {
  const left = 33 - eyeDx;
  const right = 33 + eyeDx;
  return (
    <>
      {/* ── Mund ── */}
      {mouth && (mood === 'neutral' || mood === 'warm') && (
        <path d={`M28,${mouthY} Q30.5,${mouthY + 3} 33,${mouthY + 0.5} Q35.5,${mouthY + 3} 38,${mouthY}`} {...line} strokeWidth="1.3" />
      )}
      {mouth && mood === 'cold' && <path d={`M29,${mouthY + 3} Q33,${mouthY - 1} 37,${mouthY + 3}`} {...line} strokeWidth="1.3" />}
      {mouth && mood === 'frozen' && (
        <path
          d={`M27,${mouthY + 1.5} Q28.5,${mouthY - 0.5} 30,${mouthY + 1.5} Q31.5,${mouthY + 3.5} 33,${mouthY + 1.5} Q34.5,${mouthY - 0.5} 36,${mouthY + 1.5} Q37.5,${mouthY + 3.5} 39,${mouthY + 1.5}`}
          {...line}
          strokeWidth="1.3"
        />
      )}

      {/* ── Augen ── */}
      {mood === 'neutral' && blinking && (
        <>
          <line x1={left - 2.5} y1={eyeY} x2={left + 2.5} y2={eyeY} {...line} />
          <line x1={right - 2.5} y1={eyeY} x2={right + 2.5} y2={eyeY} {...line} />
        </>
      )}
      {((mood === 'neutral' && !blinking) || mood === 'cold') && (
        <>
          {[left, right].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={eyeY} rx="2.3" ry="2.9" fill={OUTLINE} />
              <circle cx={x + 0.6} cy={eyeY - 1.1} r="0.9" fill="white" />
            </g>
          ))}
        </>
      )}

      <PetSunglasses
        mood={mood}
        frame={{ y: eyeY - 5, w: 12, h: 10, rx: 4 }}
        leftX={left - 6} rightX={right - 6}
        leftTemple={[left - 6, eyeY, left - 7.5, eyeY - 1.5]}
        rightTemple={[right + 6, eyeY, right + 7.5, eyeY - 1.5]}
      />

      <PetWorriedBrows
        mood={mood}
        leftBrow={{ x1: left - 3.5, y1: eyeY - 6.5, x2: left + 2.5, y2: eyeY - 4.5 }}
        rightBrow={{ x1: right - 2.5, y1: eyeY - 4.5, x2: right + 3.5, y2: eyeY - 6.5 }}
      />

      <PetFrozenEyes
        mood={mood}
        leftBox={{ l: left - 3, t: eyeY - 3, r: left + 3, b: eyeY + 3 }}
        rightBox={{ l: right - 3, t: eyeY - 3, r: right + 3, b: eyeY + 3 }}
      />
    </>
  );
}

/** Zwei Vorderbeine als Säulen mit Zehennägeln. */
export function FrontLegs({ fur, top }: { fur: string; top: number }) {
  return (
    <>
      {[23.5, 34].map((x) => (
        <g key={x}>
          <path d={`M${x},${top} L${x},72 C${x},77.5 ${x + 8.5},77.5 ${x + 8.5},72 L${x + 8.5},${top}`} fill={fur} {...line} />
          {[2.2, 4.25, 6.3].map((dx) => (
            <ellipse key={dx} cx={x + dx} cy="74" rx="0.85" ry="1.3" fill={IVORY} />
          ))}
        </g>
      ))}
    </>
  );
}
