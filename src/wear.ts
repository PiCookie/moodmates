// Reicht Kleidung und Extras an die gemeinsamen Bausteine der Zeichnungen (petParts) weiter.
import { createContext } from 'react';
import type { Effect, Outfit } from './outfit';
import type { Anchor } from './anchors';

export interface Wear {
  outfit?: Outfit;
  effects?: readonly Effect[];
  anchor?: Anchor;
  /** Schweißtropfen: bei "hot" oder als zugeschaltetes Extra */
  sweating?: boolean;
}

export const WearContext = createContext<Wear>({});
