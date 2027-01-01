import type { Weather } from './shared';
// Kleidung und Extras eines Moodmates. Ohne React, damit auch `moodmates/core` die Typen kennt.

/** Was der Moodmate trägt: höchstens ein Teil je Platz. */
export interface Outfit {
  head?: 'beanie' | 'hat' | 'chef-hat' | 'crown' | 'bow';
  eyes?: 'sunglasses' | 'round-glasses';
  neck?: 'scarf';
  /** Was er bei sich hat */
  hand?: 'microphone' | 'umbrella' | 'knitting';
}

/** Bedeckungen, die den Scheitel ganz verdecken: Ohren, Hörner und Schöpfe darunter werden nicht gezeichnet. */
export function isHatted(head: Outfit['head']): boolean {
  return head === 'beanie' || head === 'hat' || head === 'chef-hat';
}

/** Zuschaltbare Extras rund um den Moodmate. */
export type Effect = 'snow' | 'icicles' | 'sun' | 'sweat' | 'rain' | 'fog' | 'wind' | 'storm';

/** Extras, die ein Wetter von sich aus mitbringt. */
export const WEATHER_EFFECTS: Record<Weather, readonly Effect[]> = {
  frozen: ['snow', 'icicles'],
  cold:   ['snow'],
  warm:   ['sun'],
  hot:    ['sun', 'sweat'],
  rain:   ['rain'],
  fog:    ['fog'],
  wind:   ['wind'],
  storm:  ['storm', 'rain'],
};
