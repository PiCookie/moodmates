import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { DESIGNS, designsOf, PETS_WITH_V2 } from './designs';
import { MoodmateSprite } from './MoodmateSprite';
import { ALL_PET_TYPES } from './pets';
import type { PetType } from './pets';
import type { Design } from './designs';

const markup = (type: PetType, design?: Design) => {
  const { container } = render(<MoodmateSprite type={type} design={design} mood="neutral" />);
  const html = container.innerHTML;
  cleanup();
  return html;
};

describe('Zeichnungsversionen', () => {
  afterEach(cleanup);

  it('nennt für die überarbeiteten Arten v1 und v2, für alle anderen nur v2', () => {
    for (const type of ALL_PET_TYPES) {
      const expected = (PETS_WITH_V2 as readonly PetType[]).includes(type) ? ['v1', 'v2'] : ['v2'];
      expect(designsOf(type)).toEqual(expected);
    }
  });

  it('zeigt ohne design die neueste Zeichnung', () => {
    expect(markup('cat')).toBe(markup('cat', DESIGNS.at(-1)));
  });

  it.each(PETS_WITH_V2)('zeichnet %s in v2 anders als in v1', (type) => {
    expect(markup(type, 'v2')).not.toBe(markup(type, 'v1'));
  });

  it('zeigt bei einer Art mit nur einer Zeichnung in jeder Version diese', () => {
    for (const type of ALL_PET_TYPES.filter((t) => !(PETS_WITH_V2 as readonly PetType[]).includes(t))) {
      expect(markup(type, 'v2')).toBe(markup(type, 'v1'));
    }
  });

  it('führt die später dazugekommenen Arten erst ab v2', () => {
    for (const type of ['kangaroo', 'koala', 'platypus', 'wombat', 'pig', 'cow', 'chicken', 'sheep', 'unicorn', 'phoenix', 'mermaid', 'boy', 'girl', 'man', 'woman', 'grandfather', 'grandmother', 'giraffe', 'zebra', 'monkey', 'bee', 'ladybug', 'butterfly', 'snail', 'horse', 'goat', 'duck', 'donkey', 'squirrel', 'deer', 'raccoon', 'wolf', 'bat', 'walrus', 'reindeer', 'arctic-fox', 'orangutan', 'peacock', 'snow-leopard', 'mouse', 'guinea-pig', 'budgie', 'crocodile', 'flamingo', 'yeti', 'griffin', 'fairy', 'santa', 'snowman', 'gingerbread', 'elf', 'angel', 'christmas-tree', 'tin-robot', 'orb-robot', 'screen-robot', 'robo-dog', 'track-robot', 'scout-robot'] as const) {
      expect(designsOf(type)).toEqual(['v2']);
    }
  });
});
