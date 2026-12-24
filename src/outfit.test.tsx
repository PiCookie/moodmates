import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { ANCHORS } from './anchors';
import { MoodmateSprite } from './MoodmateSprite';
import type { MoodmateSpriteProps } from './MoodmateSprite';
import { ALL_PET_TYPES } from './pets';
import { designsOf } from './designs';

const markup = (props: Partial<MoodmateSpriteProps> = {}) => {
  const { container } = render(<MoodmateSprite type="cat" mood="neutral" {...props} />);
  const html = container.innerHTML;
  cleanup();
  return html;
};

describe('Kleidung und Extras', () => {
  afterEach(cleanup);

  it('ändert ohne Angaben nichts', () => {
    expect(markup({ outfit: {}, effects: [] })).toBe(markup());
  });

  it.each(ALL_PET_TYPES)('zieht %s von sich aus keinen Schal an, auch wenn es kalt ist', (type) => {
    for (const design of designsOf(type)) {
      for (const mood of ['cold', 'frozen'] as const) {
        const cold = { type, design, mood, weather: mood };
        expect(markup({ ...cold, outfit: { neck: 'scarf' } })).not.toBe(markup(cold));
      }
    }
  });

  it.each(ALL_PET_TYPES)('zieht %s in jeder Version den Schal und die Extras an', (type) => {
    for (const design of designsOf(type)) {
      const plain = markup({ type, design });
      expect(markup({ type, design, outfit: { neck: 'scarf' } })).not.toBe(plain);
      for (const effect of ['snow', 'icicles', 'sun', 'sweat'] as const) {
        expect(markup({ type, design, effects: [effect] }), effect).not.toBe(plain);
      }
    }
  });

  it.each(Object.keys(ANCHORS) as (keyof typeof ANCHORS)[])('setzt %s Kopfbedeckungen und Brillen auf', (type) => {
    for (const design of designsOf(type)) {
      const seen = new Set([markup({ type, design })]);
      for (const head of ['beanie', 'hat', 'crown', 'bow'] as const) seen.add(markup({ type, design, outfit: { head } }));
      for (const eyes of ['sunglasses', 'round-glasses'] as const) seen.add(markup({ type, design, outfit: { eyes } }));
      expect(seen.size).toBe(7);
    }
  });
});
