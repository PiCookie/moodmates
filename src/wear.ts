import type { Mood } from './shared';
// Reicht Kleidung und Extras an die gemeinsamen Bausteine der Zeichnungen (petParts) weiter.
import { createContext } from 'react';
import type { Effect, Outfit } from './outfit';
import type { Anchor } from './anchors';

export interface Wear {
  outfit?: Outfit;
  effects?: readonly Effect[];
  anchor?: Anchor;
  /** Warmes Wetter: rote Wangen */
  warm?: boolean;
  /** Kaltes Wetter: das Tier zittert */
  shivering?: boolean;
  /** Bei Wind schwankt die Figur */
  swaying?: boolean;
  /** Für die Gesichter, die über der Zeichnung liegen */
  mood?: Mood;
  blinking?: boolean;
}

export const WearContext = createContext<Wear>({});
