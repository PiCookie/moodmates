// Zeichnungsversionen. "v1" gibt es für jede Art und ist der Standard; "v2" gibt es für alle Arten außer den
// in 0.6.0 neu gezeichneten (Igel, Capybara, Elefant, Bär, Eisbär, Dinosaurier). Arten ohne v2 zeigen auch bei design="v2" die v1-Zeichnung.
import type { PetType } from './pets';

export type Design = 'v1' | 'v2';

export const DESIGNS = ['v1', 'v2'] as const satisfies readonly Design[];

export const PETS_WITH_V2 = ['cat', 'dog', 'rabbit', 'hamster', 'lion', 'hippo', 'meerkat', 'panda', 'dragon', 'tiger', 'red-panda', 'llama', 'sloth', 'piranha', 'penguin', 'seal', 'frog', 'turtle', 'owl', 'fox', 'clownfish', 'blue-tang', 'pufferfish', 'seahorse', 'jellyfish', 'starfish', 'octopus', 'dolphin', 'shark', 'blue-whale', 'killer-whale', 'sperm-whale', 'beluga', 'narwhal'] as const satisfies readonly PetType[];

/** Die Versionen, in denen eine Art gezeichnet ist. */
export function designsOf(type: PetType): Design[] {
  return (PETS_WITH_V2 as readonly PetType[]).includes(type) ? ['v1', 'v2'] : ['v1'];
}
