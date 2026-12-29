import { ALL_PET_TYPES } from './pets';
import type { PetType } from './pets';

// Die Gruppen, in denen Tierarten für Auswahllisten und Übersichten angezeigt werden. Die Reihenfolge hier
// ist die Reihenfolge der Anzeige. Die Anzeigenamen stehen in `categoryNames` (messages.en.ts).
export const PET_CATEGORIES = [
  'humans', 'pets', 'farm', 'crawlies', 'nature', 'africa', 'asia', 'australia', 'south-america', 'polar', 'sea', 'dinosaurs', 'mythical', 'christmas', 'robots',
] as const;

export type PetCategory = (typeof PET_CATEGORIES)[number];

// Jede Art gehört genau zu einer Kategorie. Der Typ Record<PetType, …> sorgt dafür, dass eine neue Art
// ohne Kategorie nicht kompiliert; ein Test prüft, dass keine Kategorie leer bleibt.
const CATEGORY_OF: Record<PetType, PetCategory> = {
  'cat': 'pets', 'dog': 'pets', 'rabbit': 'pets', 'hamster': 'pets', 'mouse': 'pets', 'guinea-pig': 'pets', 'budgie': 'pets',
  'pig': 'farm', 'cow': 'farm', 'chicken': 'farm', 'sheep': 'farm', 'horse': 'farm', 'goat': 'farm', 'duck': 'farm', 'donkey': 'farm',
  'lion': 'africa', 'elephant': 'africa', 'hippo': 'africa', 'meerkat': 'africa', 'giraffe': 'africa', 'zebra': 'africa', 'monkey': 'africa', 'crocodile': 'africa', 'flamingo': 'africa',
  'panda': 'asia', 'tiger': 'asia', 'red-panda': 'asia', 'orangutan': 'asia', 'peacock': 'asia', 'snow-leopard': 'asia',
  'kangaroo': 'australia', 'koala': 'australia', 'platypus': 'australia', 'wombat': 'australia',
  'capybara': 'south-america', 'llama': 'south-america', 'sloth': 'south-america', 'piranha': 'south-america',
  'penguin': 'polar', 'seal': 'polar', 'polar-bear': 'polar', 'walrus': 'polar', 'reindeer': 'polar', 'arctic-fox': 'polar',
  'frog': 'nature', 'turtle': 'nature', 'bear': 'nature', 'hedgehog': 'nature', 'owl': 'nature', 'fox': 'nature', 'squirrel': 'nature', 'deer': 'nature', 'raccoon': 'nature', 'wolf': 'nature', 'bat': 'nature',
  'shark': 'sea', 'blue-whale': 'sea', 'sperm-whale': 'sea', 'killer-whale': 'sea', 'beluga': 'sea',
  'narwhal': 'sea', 'dolphin': 'sea', 'clownfish': 'sea', 'blue-tang': 'sea', 'pufferfish': 'sea',
  'jellyfish': 'sea', 'seahorse': 'sea', 'starfish': 'sea', 'octopus': 'sea',
  'trex': 'dinosaurs', 'triceratops': 'dinosaurs', 'stegosaurus': 'dinosaurs',
  'brachiosaurus': 'dinosaurs', 'pteranodon': 'dinosaurs', 'ankylosaurus': 'dinosaurs',
  'dragon': 'mythical', 'unicorn': 'mythical', 'phoenix': 'mythical', 'mermaid': 'mythical', 'yeti': 'mythical', 'griffin': 'mythical', 'fairy': 'mythical',
  'santa': 'christmas', 'snowman': 'christmas', 'gingerbread': 'christmas', 'elf': 'christmas', 'angel': 'christmas', 'christmas-tree': 'christmas',
  'tin-robot': 'robots', 'orb-robot': 'robots', 'screen-robot': 'robots', 'robo-dog': 'robots', 'track-robot': 'robots', 'scout-robot': 'robots',
  'bee': 'crawlies', 'ladybug': 'crawlies', 'butterfly': 'crawlies', 'snail': 'crawlies',
  'boy': 'humans', 'girl': 'humans', 'man': 'humans', 'woman': 'humans', 'grandfather': 'humans', 'grandmother': 'humans',
};

/** Kategorie einer Tierart. */
export function petCategoryOf(type: PetType): PetCategory {
  return CATEGORY_OF[type];
}

/** Alle Tierarten einer Kategorie, in der Reihenfolge von `ALL_PET_TYPES`. */
export function petTypesIn(category: PetCategory): PetType[] {
  return ALL_PET_TYPES.filter((type) => CATEGORY_OF[type] === category);
}
