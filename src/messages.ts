import type { Mood, Weather } from './shared';
import type { EventKind } from './events';
import type { PetType } from './pets';
import type { PetCategory } from './categories';
import { MESSAGES_EN } from './messages.en';
import { MESSAGES_BY_LANGUAGE } from './languages';
import type { Language } from './languages';

// Alle Texte, die die Tiere selbst anzeigen. Eigene Texte werden als Teil-Objekt übergeben,
// fehlende Felder fallen auf die englischen Standardtexte zurück (siehe resolveMessages).
export interface PetMessages {
  /** Sprüche beim Antippen und zwischendurch je Stimmung */
  speech: Record<Mood | Weather, readonly string[]>;
  /** Sprechblasen bei Ereignissen (erster Frost, Rekord, …) */
  events: Record<EventKind, readonly string[]>;
  moodLabels: Record<Mood | Weather, string>;
  /** Anzeigename je Tierart, z. B. für die Beschriftung für Screenreader */
  petNames: Record<PetType, string>;
  /** Anzeigename je Kategorie, z. B. für Überschriften in einer Auswahlliste */
  categoryNames: Record<PetCategory, string>;
  /** Beschriftung des Tierbilds für Screenreader, z. B. "Katze: Warm" */
  spriteLabel: (petName: string, moodLabel: string) => string;
  /** Beschriftung für Screenreader am antippbaren Tier */
  tapPet: string;
  moodBarAriaLabel: string;
  /** Tooltip eines Stundensegments, z. B. "14:00 – Warm" (hour ist zweistellig) */
  moodBarHourTitle: (hour: string, moodLabel: string) => string;
}

// Reihenfolge: eigene Texte vor den Texten der gewählten Sprache vor Englisch. Eine unbekannte Sprache
// (z. B. aus gespeicherten Einstellungen) fällt auf Englisch zurück.
export function resolveMessages(overrides?: Partial<PetMessages>, language: Language = 'en'): PetMessages {
  const given = Object.entries(overrides ?? {}).filter(([, value]) => value !== undefined);
  const base = { ...MESSAGES_EN, ...(MESSAGES_BY_LANGUAGE[language] ?? MESSAGES_EN) };
  const merged: PetMessages = { ...base, ...Object.fromEntries(given) };
  // Eigene Texte von früher kennen neuere Wetterarten nicht: dort gelten die eingebauten
  if (overrides?.speech) merged.speech = { ...base.speech, ...overrides.speech };
  if (overrides?.moodLabels) merged.moodLabels = { ...base.moodLabels, ...overrides.moodLabels };
  return merged;
}

export function pickMessage(mood: Mood | Weather, messages: PetMessages = MESSAGES_EN): string {
  const pool = messages.speech[mood];
  return pool[Math.floor(Math.random() * pool.length)];
}
