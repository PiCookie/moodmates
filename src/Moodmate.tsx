import { useState, useEffect, useRef } from 'react';
import type { DetectedEvent, EventKind } from './events';
import { pickEventMessage } from './events';
import type { Mood, Tint, Weather }    from './shared';
import { pickMessage, resolveMessages } from './messages';
import type { PetMessages } from './messages';
import type { Language } from './languages';
import type { PetType }      from './pets';
import { bubbleLeftPx }      from './bubble';
import { MoodmateSprite }  from './MoodmateSprite';
import type { Design } from './designs';
import type { Effect, Outfit } from './outfit';

type SpeechVariant = 'frost' | 'summer' | 'heat' | 'online';

// Farben der Blase stehen in styles.css (mm-bubble__text--<variante>), hier nur die Spitze
const VARIANT_TAIL: Record<SpeechVariant, string> = {
  frost:  '#eff6ff',
  summer: '#fffbeb',
  heat:   '#fef2f2',
  online: '#f0fdf4',
};

// Muss zum Rand von .mm-bubble__text in styles.css passen
const BUBBLE_BORDER = '#c9c2bc';

// Rand der Spitze, passend zum Rand der Blase in styles.css; ohne Variante ein dezentes Grau
const VARIANT_BORDER: Record<SpeechVariant, string> = {
  frost:  '#85b5fc',
  summer: '#fcc84a',
  heat:   '#fc8d8f',
  online: '#4ce295',
};

const EVENT_TO_VARIANT: Record<EventKind, SpeechVariant> = {
  'first-frost':  'frost',
  'first-summer': 'summer',
  'heat-record':  'heat',
  'back-online':  'online',
};

/** Ein eigener Satz, den das Tier sagt. */
export interface MoodmateSay {
  text: string;
  /** Wie lange die Blase steht, in Millisekunden; Standard 4500. */
  duration?: number;
}

const DEFAULT_SAY_MS = 4500;

export interface MoodmateProps {
  /** Stimmung des Tiers: sein Gesicht. Die Anwendung entscheidet, wann welche gilt. */
  mood: Mood;
  /** Wetter um das Tier: Schnee, Sonne, Schweiß, Zittern und passende Sprüche */
  weather?: Weather;
  /** Färbung; ohne Angabe die eigenen Farben */
  tint?: Tint;
  size?: number;
  type: PetType;
  /** Zeichnungsversion; Standard ist die neueste. Arten mit nur einer Zeichnung zeigen immer diese. */
  design?: Design;
  /** Kleidung: höchstens je ein Teil für Kopf, Augen und Hals */
  outfit?: Outfit;
  /** Extras wie Schneeflocken oder Sonne, zusätzlich zu denen des Wetters */
  effects?: readonly Effect[];
  name?: string;
  event?: DetectedEvent | null;
  /** Sprache der Texte (`'en'` oder `'de'`); Standard Englisch. Eigene Texte in `messages` gelten vor der Sprache. */
  language?: Language;
  /** Eigene Texte (Teil-Objekt); fehlende Felder fallen auf die Sprache zurück */
  messages?: Partial<PetMessages>;
  /**
   * Ob das Tier von sich aus spricht (alle paar Sekunden) und beim Antippen eine Sprechblase zeigt.
   * Mit `false` bleibt es still; Ereignisse (`event`) zeigen ihre Blase weiterhin, weil die Anwendung sie ausdrücklich übergibt.
   */
  talk?: boolean;
  /**
   * Ein eigener Satz auf Abruf. Jedes neue Objekt zeigt die Blase erneut (auch mit demselben Text),
   * ersetzt eine laufende Blase und lässt das Tier einmal hüpfen. Gilt auch mit `talk={false}`,
   * weil die Anwendung ihn ausdrücklich übergibt. Der Text wird nicht übersetzt.
   */
  say?: MoodmateSay | null;
  /** Wird bei jedem Antippen aufgerufen, auch wenn `talk` aus ist. */
  onTap?: () => void;
}

interface SpeechBubbleProps {
  text: string;
  variant?: SpeechVariant | null;
  leftPx: number;
  /** Größe des Tiers: bei großen Tieren sitzt die Blase tiefer und die Spitze ist länger. */
  size: number;
}

function SpeechBubble({ text, variant, leftPx, size }: SpeechBubbleProps) {
  const tailFill  = variant ? VARIANT_TAIL[variant] : 'white';
  const tailLine  = variant ? VARIANT_BORDER[variant] : BUBBLE_BORDER;
  const tailScale = Math.min(1.8, Math.max(1, size / 80));
  const textClass = variant ? `mm-bubble__text mm-bubble__text--${variant}` : 'mm-bubble__text';

  return (
    <div className="mm-bubble" style={{ left: leftPx, top: Math.max(-8, size * 0.25 - 28) }}>
      <div className="mm-bubble__inner">
        {/* Bubble */}
        <div className={textClass}>
          {text}
        </div>
        {/*
          Spitze der Sprechblase: zeigt nach unten links zum Mund. Sie liegt über dem unteren Rand der Blase und
          deckt ihn zwischen ihren Ansätzen ab; umrandet sind nur die beiden Seiten.
        */}
        <svg
          className="mm-bubble__tail"
          width={18 * tailScale}
          height={13 * tailScale}
          viewBox="0 0 28 20"
          style={{ bottom: 1.5 - 13 * tailScale }}
        >
          <path d="M 26,0 C 20,7 11,15 1,19 C 7,13 11,7 12,0 Z" fill={tailFill} />
          <path d="M 26,1 C 20,7 11,15 1,19 C 7,13 11,7 12,1" fill="none" stroke={tailLine}
            strokeWidth={1.5 / tailScale} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

export function Moodmate({ mood, weather, tint, type, design, outfit, effects, size = 80, name, event, messages, language, say, talk = true, onTap }: MoodmateProps) {
  const text = resolveMessages(messages, language);
  const [blinking,       setBlinking]       = useState(false);
  const [hopping,        setHopping]        = useState(false);
  const [speechText,     setSpeechText]     = useState<string | null>(null);
  const [speechVariant,  setSpeechVariant]  = useState<SpeechVariant | null>(null);

  // Refs damit die Timers immer den aktuellen Zustand lesen, ohne neu zu starten
  // Sprüche: ein Gefühl geht vor, beim neutralen Gesicht spricht das Tier übers Wetter
  const topic: Mood | Weather = mood !== 'neutral' ? mood : weather ?? 'neutral';
  const topicRef = useRef(topic);
  const textRef = useRef(text);
  useEffect(() => {
    topicRef.current = topic;
    textRef.current = text;
  });

  const onTapRef = useRef(onTap);
  const showSpeechRef = useRef<() => void>(() => {});
  const saySentenceRef = useRef<(sentence: MoodmateSay) => void>(() => {});
  useEffect(() => {
    onTapRef.current = onTap;
    showSpeechRef.current = showSpeech;
    saySentenceRef.current = saySentence;
  });

  // Ref für den Auto-Clear-Timer der Sprechblase (damit Click den Timer resetten kann)
  const speechClearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function doTripleHop() {
    [0, 400, 800].forEach((delay) => {
      setTimeout(() => {
        setHopping(true);
        setTimeout(() => setHopping(false), 350);
      }, delay);
    });
  }

  function showSpeech() {
    if (speechClearTimerRef.current) clearTimeout(speechClearTimerRef.current);
    setSpeechText(pickMessage(topicRef.current, textRef.current));
    setSpeechVariant(null);
    hop();
    speechClearTimerRef.current = setTimeout(() => {
      setSpeechText(null);
      speechClearTimerRef.current = null;
    }, 4500);
  }

  function saySentence(sentence: MoodmateSay) {
    if (speechClearTimerRef.current) clearTimeout(speechClearTimerRef.current);
    setSpeechText(sentence.text);
    setSpeechVariant(null);
    hop();
    speechClearTimerRef.current = setTimeout(() => {
      setSpeechText(null);
      speechClearTimerRef.current = null;
    }, sentence.duration ?? DEFAULT_SAY_MS);
  }

  function hop() {
    setHopping(true);
    setTimeout(() => setHopping(false), 450);
  }

  function handleTap() {
    if (talk) showSpeech();
    else hop();
    onTapRef.current?.();
  }

  // ── Ereignis-Reaktion ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!event) return;
    if (speechClearTimerRef.current) clearTimeout(speechClearTimerRef.current);
    setSpeechText(pickEventMessage(event.kind, textRef.current));
    setSpeechVariant(EVENT_TO_VARIANT[event.kind]);
    doTripleHop();
    speechClearTimerRef.current = setTimeout(() => {
      setSpeechText(null);
      setSpeechVariant(null);
      speechClearTimerRef.current = null;
    }, 8000);
  }, [event]);

  // ── Eigener Satz ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (say) saySentenceRef.current(say);
  }, [say]);

  const shivering = weather === 'cold' || weather === 'frozen' || weather === 'storm';
  const canHop    = !shivering && (mood === 'neutral' || mood === 'happy');

  // ── Blinzeln (alle paar Sekunden) ────────────────────────────────────────
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const schedule = (delay: number) => {
      const t1 = setTimeout(() => {
        setBlinking(true);
        const t2 = setTimeout(() => { setBlinking(false); schedule(3500 + Math.random() * 4000); }, 160);
        timers.push(t2);
      }, delay);
      timers.push(t1);
    };
    schedule(500 + Math.random() * 2500);
    return () => timers.forEach(clearTimeout);
  }, []);

  // ── Hüpfen (nicht beim Frieren) ──────────────────────────────────────────
  useEffect(() => {
    if (!canHop) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const schedule = (delay: number) => {
      const t1 = setTimeout(() => {
        setHopping(true);
        const t2 = setTimeout(() => { setHopping(false); schedule(9000 + Math.random() * 9000); }, 450);
        timers.push(t2);
      }, delay);
      timers.push(t1);
    };
    schedule(500 + Math.random() * 2500);
    return () => { timers.forEach(clearTimeout); setHopping(false); };
  }, [canHop]);

  // ── Sprechblase (alle 20-45 Sekunden, erste nach 1-4 s) ─────────────────
  useEffect(() => {
    if (!talk) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const schedule = (delay: number) => {
      const t1 = setTimeout(() => {
        // Eine laufende Blase (Ereignis, eigener Satz, Antippen) nicht überschreiben, sondern später sprechen
        if (speechClearTimerRef.current) { schedule(4500); return; }
        showSpeechRef.current();
        const t2 = setTimeout(() => schedule(20000 + Math.random() * 25000), 4500);
        timers.push(t2);
      }, delay);
      timers.push(t1);
    };
    schedule(1000 + Math.random() * 3000);
    return () => timers.forEach(clearTimeout);
  }, [talk]);

  const spriteProps = { mood, weather, tint, design, outfit, effects, size, blinking };

  return (
    <div className="mm-pet">
      {/* Die Blase hängt an der Tiergrafik, nicht am ganzen Container: ein langes Namensschild verschiebt sie nicht */}
      <div className="mm-pet__stage">
        {speechText && <SpeechBubble text={speechText} variant={speechVariant} leftPx={bubbleLeftPx(type, size)} size={size} />}
        <div
          className={`mm-pet__body${hopping && !shivering ? ' mm-hop' : ''}`}
          onClick={handleTap}
          role="button"
          aria-label={text.tapPet}
        >
          <MoodmateSprite type={type} messages={messages} language={language} {...spriteProps} />
        </div>
      </div>
      {name && (
        <span className="mm-pet__name">{name}</span>
      )}
    </div>
  );
}
