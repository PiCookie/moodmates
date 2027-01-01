import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { ALL_PET_TYPES } from './pets';
import { Moodmate } from './Moodmate';
import { MoodmateSprite } from './MoodmateSprite';
import type { MoodmateSpriteProps } from './MoodmateSprite';
import type { PetType } from './pets';
import { designsOf } from './designs';
import { MoodHistoryBar } from './MoodHistoryBar';
import { MESSAGES_DE } from './messages.de';
import type { PetMessages } from './messages';

const SPEECH: PetMessages['speech'] = {
  happy: ['Yay!'],
  sad: ['Sniff.'],
  angry: ['Grr!'],
  frozen: ['Brrr!'],
  cold: ['A bit chilly.'],
  neutral: ['Lovely day.'],
  warm: ['Warm!'],
  hot: ['Too hot!'],
  rain: ['Wet!'],
  fog: ['Foggy!'],
  wind: ['Windy!'],
  storm: ['Boom!'],
};

// PetSweat zeichnet einen Tropfen in dieser Farbe; kein anderes Teil nutzt sie mit dieser Deckkraft
const SWEAT = 'svg path.mm-sweat';

// Das Label nennt Stimmung oder Wetter ("Cat: Hot" gegen "Cat: Warm") und gehört nicht zur Zeichnung
const drawing = (props: Omit<MoodmateSpriteProps, 'type'>, type: PetType = 'cat') => {
  const { container, unmount } = render(<MoodmateSprite type={type} {...props} />);
  const html = container.innerHTML.replace(/ aria-label="[^"]*"/, '').replace(/(id="|url\(#|href="#)[^")]*/g, '$1');
  unmount();
  return html;
};

const SWEAT_PATH = /<path class="mm-sweat"[^>]*><\/path>/;

describe('Moodmate: Wetter', () => {
  it.each([...ALL_PET_TYPES])('%s zittert bei Kälte', (type) => {
    for (const weather of ['frozen', 'cold'] as const) {
      const { container, unmount } = render(<Moodmate mood="neutral" weather={weather} type={type} />);
      expect(container.querySelector('svg.mm-shiver'), weather).not.toBeNull();
      unmount();
    }
  });

  it.each([...ALL_PET_TYPES])('%s zittert nicht ohne Kälte, auch nicht mit frierendem Gesicht', (type) => {
    for (const weather of [undefined, 'warm', 'hot'] as const) {
      const { container, unmount } = render(<Moodmate mood="frozen" weather={weather} type={type} />);
      expect(container.querySelector('svg.mm-shiver'), weather).toBeNull();
      unmount();
    }
  });

  it.each([...ALL_PET_TYPES])('%s schwitzt bei "hot", bei "warm" nicht', (type) => {
    const hot = render(<MoodmateSprite mood="neutral" weather="hot" type={type} />);
    expect(hot.container.querySelector(SWEAT)).not.toBeNull();
    hot.unmount();

    const warm = render(<MoodmateSprite mood="neutral" weather="warm" type={type} />);
    expect(warm.container.querySelector(SWEAT)).toBeNull();
  });

  it('zeigt "hot" sonst wie "warm"', () => {
    expect(drawing({ mood: 'neutral', weather: 'hot' }).replace(SWEAT_PATH, '')).toBe(drawing({ mood: 'neutral', weather: 'warm' }));
  });
});

describe('Regen und Nebel', () => {
  it.each([...ALL_PET_TYPES])('%s steht bei "rain" im Regen und bei "fog" im Nebel, ohne zu zittern', (type) => {
    for (const design of designsOf(type)) {
      for (const weather of ['rain', 'fog'] as const) {
        const { container, unmount } = render(<Moodmate mood="neutral" weather={weather} type={type} design={design} />);
        expect(container.querySelector(`.mm-${weather}`), weather).not.toBeNull();
        expect(container.querySelector('svg.mm-shiver'), weather).toBeNull();
        unmount();
      }
    }
  });
});

describe('Wind und Gewitter', () => {
  it.each([...ALL_PET_TYPES])('%s schwankt bei "wind" und zittert im Regen bei "storm"', (type) => {
    for (const design of designsOf(type)) {
      const wind = render(<Moodmate mood="neutral" weather="wind" type={type} design={design} />);
      expect(wind.container.querySelector('svg.mm-sway .mm-wind')).not.toBeNull();
      expect(wind.container.querySelector('svg.mm-shiver')).toBeNull();
      wind.unmount();

      const storm = render(<Moodmate mood="neutral" weather="storm" type={type} design={design} />);
      expect(storm.container.querySelector('svg.mm-shiver .mm-storm')).not.toBeNull();
      expect(storm.container.querySelector('.mm-rain')).not.toBeNull();
      storm.unmount();
    }
  });
});

describe('Moodmate: Gesicht, Wetter und Färbung sind unabhängig', () => {
  it.each([...ALL_PET_TYPES])('%s ändert mit der Stimmung nur das Gesicht', (type) => {
    for (const design of designsOf(type)) {
      const neutral = drawing({ mood: 'neutral', design }, type);
      for (const mood of ['happy', 'sad', 'angry', 'cold', 'frozen'] as const) {
        expect(drawing({ mood, design }, type), `${design} ${mood}`).not.toBe(neutral);
      }
    }
  });

  it.each([...ALL_PET_TYPES])('%s wird nur durch tint gefärbt', (type) => {
    for (const design of designsOf(type)) {
      expect(drawing({ mood: 'neutral', design, tint: 'blue' }, type), design).not.toBe(drawing({ mood: 'neutral', design }, type));
    }
  });

  it.each(['owl', 'cat'] as const)('%s kneift beim Frieren beide Augen zu, mit oder ohne Mund', (type) => {
    const { container } = render(<MoodmateSprite type={type} design="v2" mood="cold" />);

    expect(container.querySelectorAll('path[stroke-width="1.8"]')).toHaveLength(2);
  });

  // Junge, Schnecke und Fische verschieben ihren Kopf als Gruppe: das X muss dort sitzen, wo sonst das Auge ist
  it.each([...ALL_PET_TYPES])('%s setzt die X-Augen in v2 auf die offenen Augen', (type) => {
    const open = render(<MoodmateSprite type={type} design="v2" mood="neutral" />);
    const eyes = [...open.container.querySelectorAll('ellipse[rx="2.3"][ry="2.9"]')]
      .map((e) => [Number(e.getAttribute('cx')), Number(e.getAttribute('cy'))]);
    open.unmount();

    const frozen = render(<MoodmateSprite type={type} design="v2" mood="frozen" />);
    const crosses = [...frozen.container.querySelectorAll('path[stroke-width="2.2"]')].map((path) => {
      const [x1, y1, x2, y2] = path.getAttribute('d')!.match(/-?[\d.]+/g)!.map(Number);
      return [(x1! + x2!) / 2, (y1! + y2!) / 2];
    });
    // Arten mit eigenen Augen (etwa Frosch oder Eule) haben keine solchen Ellipsen
    if (eyes.length === 2 && crosses.length === 2) expect(crosses).toEqual(eyes);
  });

  it('zeigt alte Werte wie "warm" als neutrales Gesicht', () => {
    expect(drawing({ mood: 'warm' as 'neutral' })).toBe(drawing({ mood: 'neutral' }));
  });
});

describe('Moodmate: Sprüche', () => {
  it.each([
    ['cold', undefined, 'A bit chilly.'],
    ['neutral', 'warm', 'Warm!'],
    ['neutral', 'hot', 'Too hot!'],
    ['frozen', 'hot', 'Brrr!'],
  ] as const)('mood="%s" weather="%s" sagt %s', (mood, weather, expected) => {
    render(<Moodmate type="cat" mood={mood} weather={weather} messages={{ speech: SPEECH }} />);

    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByText(expected)).toBeInTheDocument();
  });
});

describe('Moodmate: Hüpfen', () => {
  it.each([undefined, 'warm', 'hot'] as const)('hüpft bei weather="%s" nach dem Antippen', (weather) => {
    const { container } = render(<Moodmate mood="neutral" weather={weather} type="cat" />);

    fireEvent.click(screen.getByRole('button'));

    expect(container.querySelector('.mm-pet__body.mm-hop')).not.toBeNull();
  });

  it.each(['frozen', 'cold'] as const)('hüpft bei weather="%s" nicht', (weather) => {
    const { container } = render(<Moodmate mood="neutral" weather={weather} type="cat" />);

    fireEvent.click(screen.getByRole('button'));

    expect(container.querySelector('.mm-pet__body.mm-hop')).toBeNull();
  });
});

describe('Moodmate: talk und onTap', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('spricht von selbst, solange talk nicht abgeschaltet ist', () => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0);
    render(<Moodmate type="cat" mood="neutral" messages={{ speech: SPEECH }} />);

    act(() => { vi.advanceTimersByTime(1_001); });

    expect(screen.getByText('Lovely day.')).toBeInTheDocument();
  });

  it('überschreibt mit dem ersten Spruch keine Blase, die noch steht', () => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0);
    render(<Moodmate type="cat" mood="neutral" messages={{ speech: SPEECH }} say={{ text: 'Hallo', duration: 3000 }} />);

    act(() => { vi.advanceTimersByTime(2_000); });
    expect(screen.getByText('Hallo')).toBeInTheDocument();

    act(() => { vi.advanceTimersByTime(3_600); });
    expect(screen.getByText('Lovely day.')).toBeInTheDocument();
  });

  it('spricht mit talk={false} nicht von selbst', () => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0);
    render(<Moodmate type="cat" mood="neutral" talk={false} messages={{ speech: SPEECH }} />);

    act(() => { vi.advanceTimersByTime(120_000); });

    expect(screen.queryByText('Lovely day.')).toBeNull();
  });

  it('zeigt mit talk={false} beim Antippen keine Blase, hüpft aber', () => {
    const { container } = render(<Moodmate type="cat" mood="neutral" talk={false} messages={{ speech: SPEECH }} />);

    fireEvent.click(screen.getByRole('button'));

    expect(screen.queryByText('Lovely day.')).toBeNull();
    expect(container.querySelector('.mm-pet__body.mm-hop')).not.toBeNull();
  });

  it('zeigt mit talk={false} trotzdem die Blase eines Ereignisses', () => {
    render(<Moodmate type="cat" mood="cold" talk={false} event={{ kind: 'first-frost' }} />);

    expect(document.querySelector('.mm-bubble')).not.toBeNull();
  });

  it.each([true, false])('ruft onTap bei jedem Antippen auf (talk=%s)', (talk) => {
    const onTap = vi.fn();
    render(<Moodmate type="cat" mood="neutral" talk={talk} onTap={onTap} />);

    fireEvent.click(screen.getByRole('button'));
    fireEvent.click(screen.getByRole('button'));

    expect(onTap).toHaveBeenCalledTimes(2);
  });

  it('ruft das zuletzt übergebene onTap auf', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender } = render(<Moodmate type="cat" mood="neutral" onTap={first} />);
    rerender(<Moodmate type="cat" mood="neutral" onTap={second} />);

    fireEvent.click(screen.getByRole('button'));

    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
  });
});

describe('Moodmate: say', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('zeigt den eigenen Satz und lässt das Tier hüpfen', () => {
    const { container } = render(<Moodmate type="cat" mood="neutral" say={{ text: 'Gespeichert ✓' }} />);

    expect(screen.getByText('Gespeichert ✓')).toBeInTheDocument();
    expect(container.querySelector('.mm-pet__body.mm-hop')).not.toBeNull();
  });

  it('zeigt nichts bei null oder ohne Prop', () => {
    const { rerender } = render(<Moodmate type="cat" mood="neutral" say={null} />);
    expect(document.querySelector('.mm-bubble')).toBeNull();
    rerender(<Moodmate type="cat" mood="neutral" />);
    expect(document.querySelector('.mm-bubble')).toBeNull();
  });

  it('zeigt den Satz auch mit talk={false}', () => {
    render(<Moodmate type="cat" mood="neutral" talk={false} say={{ text: 'Hallo' }} />);

    expect(screen.getByText('Hallo')).toBeInTheDocument();
  });

  it('lässt die Blase nach 4,5 s verschwinden und nach duration, wenn angegeben', () => {
    vi.useFakeTimers();
    const { rerender } = render(<Moodmate type="cat" mood="neutral" say={{ text: 'Standard' }} />);
    act(() => { vi.advanceTimersByTime(4499); });
    expect(screen.getByText('Standard')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(2); });
    expect(screen.queryByText('Standard')).toBeNull();

    rerender(<Moodmate type="cat" mood="neutral" say={{ text: 'Kurz', duration: 1000 }} />);
    act(() => { vi.advanceTimersByTime(999); });
    expect(screen.getByText('Kurz')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(2); });
    expect(screen.queryByText('Kurz')).toBeNull();
  });

  it('zeigt denselben Text mit einem neuen Objekt erneut und setzt den Timer zurück', () => {
    vi.useFakeTimers();
    const { rerender } = render(<Moodmate type="cat" mood="neutral" say={{ text: 'Nochmal' }} />);
    act(() => { vi.advanceTimersByTime(4000); });
    rerender(<Moodmate type="cat" mood="neutral" say={{ text: 'Nochmal' }} />);
    act(() => { vi.advanceTimersByTime(4000); });

    expect(screen.getByText('Nochmal')).toBeInTheDocument();
  });

  it('ersetzt eine laufende Blase', () => {
    const { rerender } = render(<Moodmate type="cat" mood="neutral" say={{ text: 'Eins' }} />);
    rerender(<Moodmate type="cat" mood="neutral" say={{ text: 'Zwei' }} />);

    expect(screen.queryByText('Eins')).toBeNull();
    expect(screen.getByText('Zwei')).toBeInTheDocument();
  });

  it('übersetzt den Text nicht', () => {
    render(<Moodmate type="cat" mood="neutral" language="de" say={{ text: 'Hello' }} />);

    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});

describe('Sprache', () => {
  afterEach(() => { vi.restoreAllMocks(); });

  it('Moodmate mit language="de" sagt einen deutschen Spruch und hat ein deutsches Label', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    render(<Moodmate type="cat" mood="neutral" language="de" />);

    expect(screen.getByRole('button', { name: MESSAGES_DE.tapPet })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByText(MESSAGES_DE.speech.neutral[0])).toBeInTheDocument();
  });

  it('Moodmate mit language="de" nennt das Tier auf Deutsch für Screenreader', () => {
    render(<Moodmate type="cat" mood="neutral" weather="warm" language="de" />);

    expect(screen.getByRole('img', { name: 'Katze: Warm' })).toBeInTheDocument();
  });

  it('eigene Texte gelten vor der Sprache', () => {
    render(<Moodmate type="cat" mood="neutral" language="de" messages={{ tapPet: 'Streicheln' }} />);

    expect(screen.getByRole('button', { name: 'Streicheln' })).toBeInTheDocument();
  });

  it('MoodmateSprite mit language="de" beschriftet auf Deutsch', () => {
    render(<MoodmateSprite type="dog" mood="cold" language="de" />);

    expect(screen.getByRole('img', { name: 'Hund: Kalt' })).toBeInTheDocument();
  });

  it('MoodHistoryBar mit language="de" beschriftet Balken und Legende auf Deutsch', () => {
    render(<MoodHistoryBar moods={['cold', 'neutral']} language="de" />);

    expect(screen.getByRole('img', { name: MESSAGES_DE.moodBarAriaLabel })).toBeInTheDocument();
    expect(screen.getByText(/Kalt 50 %/)).toBeInTheDocument();
    expect(screen.getByTitle('00:00 Uhr – Kalt')).toBeInTheDocument();
  });

  it('ohne language bleibt alles englisch', () => {
    render(<Moodmate type="cat" mood="neutral" weather="warm" />);

    expect(screen.getByRole('img', { name: 'Cat: Warm' })).toBeInTheDocument();
  });
});
