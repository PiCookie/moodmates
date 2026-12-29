// Gemeinsames für die Roboter: dicke Gliedmaßen mit Umrisslinie.
import { OUTLINE } from '../shared';

export function Limb({ d, color, width = 4 }: { d: string; color: string; width?: number }) {
  const round = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <>
      <path d={d} stroke={OUTLINE} strokeWidth={width + 3} {...round} />
      <path d={d} stroke={color} strokeWidth={width} {...round} />
    </>
  );
}

export const METAL = '#aab7c4';
export const METAL_DARK = '#8b98a5';
