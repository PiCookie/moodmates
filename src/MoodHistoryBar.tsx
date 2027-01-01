import type { Mood, Weather } from './shared';

/** Der Balken zeigt wahlweise Stimmungen oder Wetter. */
type State = Mood | Weather;
import { resolveMessages } from './messages';
import type { PetMessages } from './messages';
import type { Language } from './languages';

const MOOD_COLORS: Record<State, string> = {
  frozen:  '#818cf8',  // Indigo
  cold:    '#7dd3fc',  // Sky-Blau
  neutral: '#6ee7b7',  // Smaragdgrün
  warm:    '#fbbf24',  // Amber
  hot:     '#f87171',  // Rot
  rain:    '#2563eb',  // Regenblau
  fog:     '#cbd5e1',  // Nebelgrau
  wind:    '#5eead4',  // Türkis
  storm:   '#475569',  // Gewittergrau
  happy:   '#f9a8d4',  // Rosa
  sad:     '#60a5fa',  // Blau
  angry:   '#dc2626',  // Dunkelrot
};

const MOOD_ORDER: State[] = ['happy', 'sad', 'angry', 'frozen', 'cold', 'neutral', 'warm', 'hot', 'rain', 'fog', 'wind', 'storm'];

interface Props {
  /** Stimmung oder Wetter je Stunde; die Anwendung bestimmt sie (das Paket kennt keine Temperaturen) */
  moods: State[];
  /** Sprache der Texte (`'en'` oder `'de'`); Standard Englisch */
  language?: Language;
  /** Eigene Texte (Teil-Objekt); fehlende Felder fallen auf die Sprache zurück */
  messages?: Partial<PetMessages>;
}

export function MoodHistoryBar({ moods, messages, language }: Props) {
  if (moods.length === 0) return null;

  const text = resolveMessages(messages, language);

  const counts = moods.reduce<Record<State, number>>(
    (acc, m) => { acc[m]++; return acc; },
    { happy: 0, sad: 0, angry: 0, frozen: 0, cold: 0, neutral: 0, warm: 0, hot: 0, rain: 0, fog: 0, wind: 0, storm: 0 },
  );

  const total = moods.length;

  return (
    <div className="mm-mood-bar">

      {/* ── Farbbalken: ein Segment pro Stunde ── */}
      <div
        className="mm-mood-bar__bar"
        role="img"
        aria-label={text.moodBarAriaLabel}
      >
        {moods.map((mood, i) => (
          <div
            key={i}
            className="mm-mood-bar__segment"
            style={{ backgroundColor: MOOD_COLORS[mood] }}
            title={text.moodBarHourTitle(String(i).padStart(2, '0'), text.moodLabels[mood])}
          />
        ))}
      </div>

      {/* ── Legende: nur vorhandene Stimmungen ── */}
      <div className="mm-mood-bar__legend">
        {MOOD_ORDER
          .filter((m) => counts[m] > 0)
          .map((m) => (
            <span key={m} className="mm-mood-bar__legend-item">
              <span
                className="mm-mood-bar__dot"
                style={{ backgroundColor: MOOD_COLORS[m] }}
              />
              {text.moodLabels[m]} {Math.round((counts[m] / total) * 100)} %
            </span>
          ))}
      </div>

    </div>
  );
}
