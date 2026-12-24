// Zeichnungsversionen. "v1" ist der Standard. Bei Igel, Capybara, Elefant, Bär, Eisbär und den Dinosauriern ist v1
// die Zeichnung von vor 0.6.0 und v2 die in 0.6.0 neu gezeichnete. Arten ohne v2 zeigen auch bei design="v2" die
// v1-Zeichnung. Das gilt für die australischen Arten (Känguru, Koala, Schnabeltier, Wombat) und die vom Bauernhof (Schwein,
// Kuh, Huhn, Schaf) sowie Einhorn, Phönix, Meerjungfrau die Menschen sowie Giraffe, Zebra und Affe die Krabbeltiere sowie Pferd, Ziege, Ente und Esel die neuen Waldtiere sowie Walross, Rentier und Polarfuchs, Orang-Utan, Pfau und Schneeleopard sowie Maus, Meerschweinchen und Wellensittich, Krokodil und Flamingo, Yeti, Greif und Fee: sie sind einmal im neueren Stil gezeichnet und haben keine eigene v2.
import type { PetType } from './pets';

export type Design = 'v1' | 'v2';

export const DESIGNS = ['v1', 'v2'] as const satisfies readonly Design[];

export const PETS_WITH_V2 = ['cat', 'dog', 'rabbit', 'hamster', 'lion', 'hippo', 'meerkat', 'panda', 'dragon', 'tiger', 'red-panda', 'llama', 'sloth', 'piranha', 'penguin', 'seal', 'frog', 'turtle', 'owl', 'fox', 'clownfish', 'blue-tang', 'pufferfish', 'seahorse', 'jellyfish', 'starfish', 'octopus', 'dolphin', 'shark', 'blue-whale', 'killer-whale', 'sperm-whale', 'beluga', 'narwhal', 'elephant', 'capybara', 'bear', 'polar-bear', 'hedgehog', 'trex', 'triceratops', 'stegosaurus', 'brachiosaurus', 'pteranodon', 'ankylosaurus'] as const satisfies readonly PetType[];

/** Die Versionen, in denen eine Art gezeichnet ist. */
export function designsOf(type: PetType): Design[] {
  return (PETS_WITH_V2 as readonly PetType[]).includes(type) ? ['v1', 'v2'] : ['v1'];
}
