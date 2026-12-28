import type { Weather } from './shared';
// Kleidung und Extras eines Moodmates. Ohne React, damit auch `moodmates/core` die Typen kennt.

/** Was der Moodmate trägt: höchstens ein Teil je Platz. */
export interface Outfit {
  head?: 'beanie' | 'hat' | 'crown' | 'bow';
  eyes?: 'sunglasses' | 'round-glasses';
  neck?: 'scarf';
  /** Was er bei sich hat */
  hand?: 'microphone' | 'umbrella';
}

/** Zuschaltbare Extras rund um den Moodmate. */
export type Effect = 'snow' | 'icicles' | 'sun' | 'sweat';

/** Extras, die ein Wetter von sich aus mitbringt. */
export const WEATHER_EFFECTS: Record<Weather, readonly Effect[]> = {
  frozen: ['snow', 'icicles'],
  cold:   ['snow'],
  warm:   ['sun'],
  hot:    ['sun', 'sweat'],
};
