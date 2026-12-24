import type { PetType } from './pets';
import type { PetProps } from './shared';
import { lookOf } from './shared';
import { resolveMessages } from './messages';
import type { PetMessages } from './messages';
import type { Language } from './languages';
import { PET_COMPONENTS, PET_COMPONENTS_V2 } from './registry';
import type { Design } from './designs';

export interface MoodmateSpriteProps extends PetProps {
  type: PetType;
  /** Zeichnungsversion; Standard `'v1'`. Arten mit nur einer Zeichnung (siehe designsOf) zeigen immer diese. */
  design?: Design;
  /** Sprache der Texte (`'en'` oder `'de'`); Standard Englisch. Hier nur für die Beschriftung für Screenreader. */
  language?: Language;
  /** Eigene Texte (Teil-Objekt); fehlende Felder fallen auf die Sprache zurück */
  messages?: Partial<PetMessages>;
}

/**
 * Das Tier als reines Bild in einer Stimmung: keine Timer, keine Sprechblase, kein Name.
 * Gedacht für Listen, Avatare und Auswahlen, in denen viele Tiere nebeneinander stehen.
 */
export function MoodmateSprite({ type, design = 'v1', messages, language, ...petProps }: MoodmateSpriteProps) {
  // Einstellungen können Arten aus älteren Versionen enthalten; dann lieber die Katze als ein Absturz
  const known: PetType = type in PET_COMPONENTS ? type : 'cat';
  const v2 = design === 'v2' ? PET_COMPONENTS_V2[known as keyof typeof PET_COMPONENTS_V2] : undefined;
  const Pet = v2 ?? PET_COMPONENTS[known];
  const text = resolveMessages(messages, language);
  // Teil-Objekte ersetzen petNames als Ganzes; ein fehlender Name darf nicht als "undefined" erscheinen
  const ariaLabel = text.spriteLabel(text.petNames[known] ?? known, text.moodLabels[petProps.mood]);
  const { look, isHot } = lookOf(petProps.mood);
  return <Pet mood={look} isHot={isHot} size={petProps.size} blinking={petProps.blinking} ariaLabel={ariaLabel} />;
}
