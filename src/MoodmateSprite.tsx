import type { PetType } from './pets';
import type { PetProps } from './shared';
import { MOODS } from './shared';
import { WEATHER_EFFECTS } from './outfit';
import { resolveMessages } from './messages';
import type { PetMessages } from './messages';
import type { Language } from './languages';
import { PET_COMPONENTS, PET_COMPONENTS_V2 } from './registry';
import type { Design } from './designs';
import { LATEST_DESIGN } from './designs';
import type { Effect, Outfit } from './outfit';
import { ANCHORS } from './anchors';
import { WearContext } from './wear';

export interface MoodmateSpriteProps extends PetProps {
  type: PetType;
  /** Zeichnungsversion; Standard ist die neueste. Arten mit nur einer Zeichnung (siehe designsOf) zeigen immer diese. */
  design?: Design;
  /** Kleidung: höchstens je ein Teil für Kopf, Augen und Hals */
  outfit?: Outfit;
  /** Extras wie Schneeflocken oder Sonne, zusätzlich zu denen des Wetters */
  effects?: readonly Effect[];
  /** Sprache der Texte (`'en'` oder `'de'`); Standard Englisch. Hier nur für die Beschriftung für Screenreader. */
  language?: Language;
  /** Eigene Texte (Teil-Objekt); fehlende Felder fallen auf die Sprache zurück */
  messages?: Partial<PetMessages>;
}

/**
 * Das Tier als reines Bild in einer Stimmung: keine Timer, keine Sprechblase, kein Name.
 * Gedacht für Listen, Avatare und Auswahlen, in denen viele Tiere nebeneinander stehen.
 */
export function MoodmateSprite({ type, design = LATEST_DESIGN, outfit, effects, messages, language, ...petProps }: MoodmateSpriteProps) {
  // Einstellungen können Arten aus älteren Versionen enthalten; dann lieber die Katze als ein Absturz
  const known: PetType = type in PET_COMPONENTS ? type : 'cat';
  const v2 = design === 'v2' ? PET_COMPONENTS_V2[known as keyof typeof PET_COMPONENTS_V2] : undefined;
  const Pet = v2 ?? PET_COMPONENTS[known];
  const text = resolveMessages(messages, language);
  // Teil-Objekte ersetzen petNames als Ganzes; ein fehlender Name darf nicht als "undefined" erscheinen
  // Ältere Werte wie "warm" (z. B. aus gespeicherten Einstellungen) zeigen das neutrale Gesicht
  const mood = MOODS.includes(petProps.mood) ? petProps.mood : 'neutral';
  const { weather, tint } = petProps;
  // Die Beschriftung nennt das Gefühl; beim neutralen Gesicht sagt das Wetter mehr
  const state = mood === 'neutral' && weather ? weather : mood;
  const ariaLabel = text.spriteLabel(text.petNames[known] ?? known, text.moodLabels[state]);
  const warm = weather === 'warm' || weather === 'hot';
  const shivering = weather === 'cold' || weather === 'frozen' || weather === 'storm';
  const swaying = weather === 'wind';
  const allEffects = [...(weather ? WEATHER_EFFECTS[weather] : []), ...(effects ?? [])];
  const anchors = ANCHORS[known];
  const anchor = v2 ? anchors.v2 : anchors.v1 ?? anchors.v2;
  return (
    <WearContext.Provider value={{ outfit, effects: allEffects, anchor, warm, shivering, swaying, mood, blinking: petProps.blinking }}>
      <Pet mood={mood} warm={warm} tint={tint ?? 'own'} size={petProps.size} blinking={petProps.blinking} ariaLabel={ariaLabel} />
    </WearContext.Provider>
  );
}
