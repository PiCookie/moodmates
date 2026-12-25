import type { PetType } from './pets';

// Zeichnungsversionen. "v1" ist der Standard. Die Arten in PETS_WITH_V2 gibt es in v1 und v2; bei Igel, Capybara,
// Elefant, Bär, Eisbär und den Dinosauriern ist v1 die Zeichnung von vor 0.6.0 und v2 die in 0.6.0 neu gezeichnete.
// Alle anderen Arten sind erst im neueren Stil dazugekommen: Es gibt sie ab v2. Wer für sie design="v1" (oder gar
// keins) angibt, bekommt trotzdem diese Zeichnung, damit nichts leer bleibt; Auswahllisten richten sich nach designsOf().

export type Design = 'v1' | 'v2';

export const DESIGNS = ['v1', 'v2'] as const satisfies readonly Design[];

/** Standard ohne `design`: immer die neueste Zeichnungsversion, DESIGNS führt sie zuletzt. */
export const LATEST_DESIGN: Design = DESIGNS[DESIGNS.length - 1]!;

export const PETS_WITH_V2 = ['cat', 'dog', 'rabbit', 'hamster', 'lion', 'hippo', 'meerkat', 'panda', 'dragon', 'tiger', 'red-panda', 'llama', 'sloth', 'piranha', 'penguin', 'seal', 'frog', 'turtle', 'owl', 'fox', 'clownfish', 'blue-tang', 'pufferfish', 'seahorse', 'jellyfish', 'starfish', 'octopus', 'dolphin', 'shark', 'blue-whale', 'killer-whale', 'sperm-whale', 'beluga', 'narwhal', 'elephant', 'capybara', 'bear', 'polar-bear', 'hedgehog', 'trex', 'triceratops', 'stegosaurus', 'brachiosaurus', 'pteranodon', 'ankylosaurus'] as const satisfies readonly PetType[];

/** Die Versionen, in denen es eine Art gibt; die erste ist die, mit der sie dazugekommen ist. */
export function designsOf(type: PetType): Design[] {
  return (PETS_WITH_V2 as readonly PetType[]).includes(type) ? ['v1', 'v2'] : ['v2'];
}
