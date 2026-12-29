import { describe, it, expect } from 'vitest';
import { ALL_PET_TYPES } from './pets';
import { PET_CATEGORIES, petCategoryOf, petTypesIn } from './categories';
import { MESSAGES_EN } from './messages.en';

describe('Kategorien', () => {
  it('ordnet jede Art genau einer Kategorie zu', () => {
    const all = PET_CATEGORIES.flatMap((category) => petTypesIn(category));

    expect([...all].sort()).toEqual([...ALL_PET_TYPES].sort());
  });

  it.each(PET_CATEGORIES)('Kategorie %s ist nicht leer und hat einen Namen', (category) => {
    expect(petTypesIn(category).length).toBeGreaterThan(0);
    expect(MESSAGES_EN.categoryNames[category]).toBeTruthy();
  });

  it('petCategoryOf und petTypesIn passen zusammen', () => {
    for (const type of ALL_PET_TYPES) {
      expect(petTypesIn(petCategoryOf(type))).toContain(type);
    }
  });

  it('hält die Reihenfolge von ALL_PET_TYPES innerhalb einer Kategorie', () => {
    expect(petTypesIn('pets')).toEqual(['cat', 'dog', 'rabbit', 'hamster', 'mouse', 'guinea-pig', 'budgie']);
  });

  it('kennt genau die vorgesehenen Kategorien in dieser Anzeigereihenfolge', () => {
    expect(PET_CATEGORIES).toEqual([
      'humans', 'pets', 'farm', 'crawlies', 'nature', 'africa', 'asia', 'australia', 'south-america', 'polar', 'sea', 'dinosaurs', 'mythical', 'christmas', 'robots',
    ]);
  });

  it('hat Drache, Einhorn, Phönix und Meerjungfrau in der Kategorie mythical', () => {
    expect(petTypesIn('mythical')).toEqual(['dragon', 'unicorn', 'phoenix', 'mermaid', 'yeti', 'griffin', 'fairy']);
  });

  it('hat die sechs Roboter in der Kategorie robots', () => {
    expect(petTypesIn('robots')).toEqual(['tin-robot', 'orb-robot', 'screen-robot', 'robo-dog', 'track-robot', 'scout-robot']);
  });

  it('hat die sechs Weihnachtsfiguren in der Kategorie christmas', () => {
    expect(petTypesIn('christmas')).toEqual(['santa', 'snowman', 'gingerbread', 'elf', 'angel', 'christmas-tree']);
  });

  it('hat die sechs Menschen in der Kategorie humans', () => {
    expect(petTypesIn('humans')).toEqual(['boy', 'girl', 'man', 'woman', 'grandfather', 'grandmother']);
  });

  it('hat auch Giraffe, Zebra und Affe in der Kategorie africa', () => {
    expect(petTypesIn('africa')).toEqual(['lion', 'elephant', 'hippo', 'meerkat', 'giraffe', 'zebra', 'monkey', 'crocodile', 'flamingo']);
  });

  it('hat Biene, Marienkäfer, Schmetterling und Schnecke in der Kategorie crawlies', () => {
    expect(petTypesIn('crawlies')).toEqual(['bee', 'ladybug', 'butterfly', 'snail']);
  });

  it('hat auch die fünf neuen Waldtiere in der Kategorie nature', () => {
    expect(petTypesIn('nature')).toEqual(expect.arrayContaining(['squirrel', 'deer', 'raccoon', 'wolf', 'bat']));
  });

  it('hat die sechs Polartiere in der Kategorie polar', () => {
    expect(petTypesIn('polar')).toEqual(['penguin', 'polar-bear', 'seal', 'walrus', 'reindeer', 'arctic-fox']);
  });

  it('hat die sechs Asiaten in der Kategorie asia', () => {
    expect(petTypesIn('asia')).toEqual(['panda', 'tiger', 'red-panda', 'orangutan', 'peacock', 'snow-leopard']);
  });

  it('hat die sieben Haustiere in der Kategorie pets', () => {
    expect(petTypesIn('pets')).toEqual(['cat', 'dog', 'rabbit', 'hamster', 'mouse', 'guinea-pig', 'budgie']);
  });

  it('hat die acht Hoftiere in der Kategorie farm', () => {
    expect(petTypesIn('farm')).toEqual(['pig', 'cow', 'chicken', 'sheep', 'horse', 'goat', 'duck', 'donkey']);
  });

  it('hat Känguru, Koala, Schnabeltier und Wombat in der Kategorie australia', () => {
    expect(petTypesIn('australia')).toEqual(['kangaroo', 'koala', 'platypus', 'wombat']);
  });

  it('hat alle sechs Dinosaurier in der Kategorie dinosaurs', () => {
    expect(petTypesIn('dinosaurs')).toEqual([
      'trex', 'triceratops', 'stegosaurus', 'brachiosaurus', 'pteranodon', 'ankylosaurus',
    ]);
  });
});
