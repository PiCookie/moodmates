# moodmates

Small animated SVG animals and people that show a mood. 92 species, speech bubbles, a mood history bar.
For React 19, no runtime dependencies, no Tailwind needed.

**[Live demo](https://picookie.github.io/moodmates/demo/)**: all 92 species by category, every mood, outfits and effects, search, speech bubbles, a switch between `v1` (the first 45 species) and `v2` (all of them) and an enlarged view on tap that you can page through with the left and right arrow keys.

**`v1`** (default):

![All 45 species, one animal in five moods and in every piece of clothing, v1 drawings](https://raw.githubusercontent.com/PiCookie/moodmates/master/docs/moodmates.svg)

**`v2`** (`design="v2"`):

![All 92 species, one animal in five moods and in every piece of clothing, v2 drawings](https://raw.githubusercontent.com/PiCookie/moodmates/master/docs/moodmates-v2.svg)

**Honest scope:** the moods are a five-step cold-to-hot scale (`frozen`, `cold`, `neutral`, `warm`, `hot`),
and the drawings (icicles, snowflakes, sun, sweat drops) and default phrases are built around it. It fits
anything you can place on a cold-to-hot axis: a temperature, room climate, CPU or server load (cold = idle,
hot = overloaded), a comfort level. It is **not** a general emotion set yet. Moods like sad, angry and happy
and more events are planned, see [IDEAS.md](IDEAS.md).

The package knows moods, not data: your app decides which value leads to which mood.

```tsx
import { Moodmate } from 'moodmates';
import 'moodmates/styles.css';

<Moodmate type="cat" mood="warm" name="Mimi" />
```

## Install

```sh
npm install moodmates
```

Peer dependency: `react ^19`. Import `moodmates/styles.css` once in your app.

## Moods

`'frozen' | 'cold' | 'neutral' | 'warm' | 'hot'`. `hot` looks like `warm`, plus sweat drops and its own phrases.
You map your data to a mood. For example, from a temperature:

```ts
import type { Mood } from 'moodmates';

function moodFromTemperature(celsius: number | null): Mood {
  if (celsius === null) return 'neutral';
  if (celsius < 0) return 'frozen';
  if (celsius < 8) return 'cold';
  if (celsius < 22) return 'neutral';
  if (celsius < 28) return 'warm';
  return 'hot';
}
```

## Components

### `<Moodmate>`: the living animal

Blinks, hops, shivers, talks from time to time and reacts to a tap.

| Prop | Type | Default | |
|---|---|---|---|
| `design` | `'v1' \| 'v2'` | `'v1'` | Drawing version, also on `MoodmateSprite`. The first 45 species exist in `v1` and `v2`, the ones added later from `v2` on (see `designsOf(type)`). A species with only one drawing shows it whatever `design` says. For hedgehog, capybara, elephant, bear, polar bear and the six dinosaurs, `v1` is the drawing from before 0.6.0 and `v2` the one redrawn for 0.6.0 |
| `outfit` | `{ head?, eyes?, neck? }` | none | Clothing, also on `MoodmateSprite`, one item per place: `head` `'beanie'`, `'hat'`, `'crown'` or `'bow'`; `eyes` `'sunglasses'` or `'round-glasses'`; `neck` `'scarf'`. No mood puts clothing on by itself |
| `effects` | `('snow' \| 'icicles' \| 'sun' \| 'sweat')[]` | none | Extras around the moodmate, independent of the mood; also on `MoodmateSprite` |
| `type` | `PetType` | required | One of 92 species, see `ALL_PET_TYPES`; each belongs to one [category](#categories) |
| `mood` | `Mood` | required | Look, phrases and hopping follow it |
| `size` | `number` | `80` | Pixels |
| `name` | `string` | none | Name tag below the animal |
| `event` | `{ kind: EventKind } \| null` | none | Shows an event bubble and hops three times (`'first-frost'`, `'first-summer'`, `'heat-record'`, `'back-online'`) |
| `language` | `'en' \| 'de'` | `'en'` | Language of the phrases and labels, see [Languages](#languages) |
| `messages` | `Partial<PetMessages>` | the language | Your own texts, see below |
| `talk` | `boolean` | `true` | `false` keeps it quiet: no speech from time to time and no bubble on a tap (it still hops). An `event` still shows its bubble, because your app passes it on purpose |
| `say` | `{ text: string; duration?: number } \| null` | none | Shows your own sentence in the bubble (default 4.5 s, `duration` in ms) and hops once. Pass a new object to show it again, also with the same text. Replaces a running bubble, works with `talk={false}`, is not translated |
| `onTap` | `() => void` | none | Called on every tap, also with `talk={false}` |

### `<MoodmateSprite>`: just the picture

No timers, no bubble, no name. For lists, avatars and pickers.

```tsx
<MoodmateSprite type="owl" mood="cold" size={52} />
```

Props: `type` (required), `mood` (required), `size`, `design` (`'v1'` or `'v2'`, see above), `blinking`, `language` and `messages` (both only used for the
screen reader label).
An unknown `type` falls back to the cat.

### `<MoodHistoryBar>`: a colored bar with one segment per hour

```tsx
<MoodHistoryBar moods={['cold', 'cold', 'neutral', 'warm', 'hot']} />
```

Props: `moods` (required), `language`, `messages`.

## Languages

English (`'en'`, the default) and German (`'de'`) are built in. Choose one with the `language` prop of
`Moodmate`, `MoodmateSprite` and `MoodHistoryBar`; it changes the phrases, the mood names, the species and
category names and the screen reader labels.

```tsx
<Moodmate type="cat" mood="warm" language="de" />
```

`LANGUAGES` lists them, and `MESSAGES_EN` and `MESSAGES_DE` hold the texts (for example for a server, see
[Without React](#without-react)). Any other language is a `PetMessages` object, see below.

## Your own texts

Pass a `Partial<PetMessages>` as `messages` to change single texts or to add a language. Your texts win over the
chosen `language`; fields you leave out come from that language (and from English if it lacks them). Use
`MESSAGES_EN` as a template (`import { MESSAGES_EN } from 'moodmates/core'`):

| Field | Content |
|---|---|
| `speech` | Phrases per mood (`frozen`, `cold`, `neutral`, `warm`, `hot`) |
| `events` | Phrases per event kind |
| `moodLabels` | Names of the moods (legend, tooltips, screen reader) |
| `petNames` | Display name per species |
| `categoryNames` | Display name per category |
| `spriteLabel(petName, moodLabel)` | Screen reader label of the picture, e.g. "Cat: Warm" |
| `tapPet` | Screen reader label of the tappable animal |
| `moodBarAriaLabel`, `moodBarHourTitle(hour, label)` | Labels of the history bar |

```tsx
const french: Partial<PetMessages> = { tapPet: 'Toucher l’animal', moodLabels: { /* ... */ } };
<Moodmate type="cat" mood="neutral" messages={french} />
```

## Styling

`moodmates/styles.css` is self-contained (classes are prefixed with `mm-`, `prefers-reduced-motion` is respected).
Two CSS variables: `--mm-name-color` (name tag, by default the text color of the page, toned down) and `--mm-legend-color` (history bar legend, by default the text color of the page, toned down).

## Categories

Every species belongs to exactly one category, for pickers and overviews: `humans`, `pets`, `farm`, `africa`, `asia`,
`australia`, `south-america`, `polar`, `nature`, `sea`, `dinosaurs`, `mythical` and `crawlies` (in this order, listed in `PET_CATEGORIES`).

```ts
import { PET_CATEGORIES, petCategoryOf, petTypesIn, MESSAGES_EN } from 'moodmates/core';

petCategoryOf('lion');                  // 'africa'
petTypesIn('pets');                     // ['cat', 'dog', 'rabbit', 'hamster']
MESSAGES_EN.categoryNames['sea'];       // 'Sea'
```

The display names are `categoryNames` in `PetMessages`, so they can be translated like the species names.
The demo and the picture above group the species this way.

## Without React

`moodmates/core` has no React and no CSS: `ALL_PET_TYPES`, `COMING_SOON_PET_TYPES`, `PET_CATEGORIES`,
`petCategoryOf()`, `petTypesIn()`, `DESIGNS`, `PETS_WITH_V2`, `designsOf()`, `randomPetType()`, `pickMessage()`, `pickEventMessage()`, `resolveMessages()`,
`MESSAGES_EN`, `MESSAGES_DE`, `LANGUAGES` and the types. Useful on a server.

## Coming soon

All species are finished, so `COMING_SOON_PET_TYPES` is currently empty. A future species that is usable but not
finished yet would be listed there: the demo and the picture above show it blurred, and `randomPetType()` does not
pick it.

## Limitations (0.x)

- The mood scale is cold-to-hot only, and the event kinds are a fixed list (`first-frost`, `first-summer`,
  `heat-record`, `back-online`). The speech phrases are about comfort, not about the weather, but the phrases of
  the first three events still are; pass your own via `messages`.
- `Moodmate` blinks and hops on a fixed schedule. The speech can be switched off with `talk={false}`. Use `MoodmateSprite` for a silent picture.
- All 92 species are in one bundle (about 380 kB minified, 83 kB gzip, with both languages).
- The API may still change before 1.0.

## Accessibility

Every animal is an SVG with `role="img"` and a label made from `petNames`, `moodLabels` and `spriteLabel`.
The tappable `Moodmate` is a button labeled by `tapPet`. With `prefers-reduced-motion`, shivering, hopping and the bubble animation are turned off (blinking and the timing of the speech still run).
This is covered by unit tests, not yet by tests with real screen readers.

## Development

```sh
pnpm install
pnpm test          # unit tests
pnpm lint && pnpm typecheck
pnpm build && pnpm test:dist   # build and smoke-test the built package
pnpm build && pnpm gen:overview   # regenerate docs/moodmates.svg (v1) and docs/moodmates-v2.svg (the pictures at the top; test:dist fails if one is stale)
```

### Releasing

1. Raise `version` in `package.json` in a pull request and merge it.
2. On `master`: `git tag -a vX.Y.Z -m vX.Y.Z && git push origin vX.Y.Z`. The `Release` workflow then creates the
   GitHub release with generated notes (it checks that the tag matches `package.json` and lies on `master`).
3. `npm publish` (by hand for now; check `npm whoami` first, an expired login shows up as a 404). Edit the generated
   notes on GitHub if they need more explanation.

## License

MIT, see [LICENSE](LICENSE). Roadmap, ideas and design decisions: [IDEAS.md](IDEAS.md).

This is a hobby project. It is not affiliated with any other product or company that uses a similar name.
