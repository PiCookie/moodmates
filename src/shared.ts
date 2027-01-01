/**
 * Die Stimmung eines Moodmates: sein Gesicht. Wetter (`weather`) und Färbung (`tint`) sind davon unabhängig.
 */
export type Mood = 'neutral' | 'happy' | 'sad' | 'angry' | 'cold' | 'frozen';

/**
 * Das Wetter um das Tier: Schnee, Eiszapfen, Sonne, Schweiß, Regen, Nebel, Wind, Gewitter, Zittern und die passenden Sprüche. Das Paket kennt
 * keine Temperaturen: Welche Messwerte zu welchem Wetter führen, entscheidet die nutzende Anwendung.
 */
export type Weather = 'frozen' | 'cold' | 'warm' | 'hot' | 'rain' | 'fog' | 'wind' | 'storm';

/** Färbung des Tiers; ohne Angabe behält es seine eigenen Farben. */
export type Tint = 'blue' | 'yellow';

/** Färbung, wie die Zeichnungen sie nachschlagen: `own` sind die eigenen Farben. */
export type Shade = 'own' | Tint;

export const MOODS: readonly Mood[] = ['neutral', 'happy', 'sad', 'angry', 'cold', 'frozen'];

/** Ob die Zeichnung ihre offenen Augen zeigt; happy lacht sie zu, cold kneift sie zu, frozen hat X-Augen. */
export const eyesOpen = (mood: Mood) => mood === 'neutral' || mood === 'sad' || mood === 'angry';

export interface PetProps {
  mood: Mood;
  weather?: Weather;
  tint?: Tint;
  size?: number;
  blinking?: boolean;
}

/** Was ein Tier von MoodmateSprite bekommt: Gesicht, Färbung, ob es warm ist, und die Beschriftung für Screenreader */
export interface AnimalProps {
  mood: Mood;
  /** Warmes Wetter: manche Tiere öffnen das Maul, glänzen oder blasen eine Fontäne */
  warm: boolean;
  tint: Shade;
  size?: number;
  blinking?: boolean;
  ariaLabel: string;
}

export const BODY_FILL: Record<Shade, string> = {
  blue:   '#dbeafe',
  own:    '#f5efe5',
  yellow: '#fef9c3',
};

export const OUTLINE = '#3d2b1f';
export const PINK    = '#f4a0b0';
