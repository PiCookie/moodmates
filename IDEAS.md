# Ideas, roadmap and decisions

One place for what is planned, what is only an idea, what is done and why the package looks the way it does.

How to use this file: write new ideas under "Ideas". When something is decided, move it to "Planned". When
it is finished, tick the box and move it to "Done" with the version it shipped in. The release notes on GitHub
are the changelog.

Each of the three lists has two parts. **Moodmates** is about the animals themselves: new species, new
moods and faces, and explicit design changes (a species that should look different, a mood that needs another
icon). **Package and project** is everything else: API, tooling, demo, docs and releases.

## Planned (decided, not built yet)

### Moodmates

New animals, faces and design changes that are decided. For a design change, write down the species, what
should look different and why.

Nothing open at the moment.

### Package and project

- [ ] **More events such as level up.** `EventKind` is a fixed list today (`first-frost`, `first-summer`,
  `heat-record`, `back-online`). It will grow, and eventually let apps define their own.

## Ideas (not decided)

### Moodmates

Ideas for new animals and for how existing ones could look or change.

- [ ] **Growth stages.** The animal grows over time: baby, adult, senior, with small changes of the icons
  per stage. Idea from the weather station app, where the stage was kept in `localStorage`. In the package
  this would be a `stage` prop; keeping the stage over time stays the job of the app (the package knows
  moods, not data).

### Package and project

- [ ] Per-animal imports so apps that use one species do not ship all 104 (about 396 kB minified, 94 kB gzip
  today).
- [ ] More theming than the two CSS variables.
- [ ] Checking the screen reader output with real assistive technology (every animal is a `role="img"`
  with a label, but this has only been tested in unit tests).
- [ ] Check the demo page on a real phone and in the real light color scheme. It was only simulated (a 390 px
  wide frame, light colors forced); that found three problems, fixed in 0.2.1.
- [ ] **Visible gaps in the API.** Apps notice these first. Each one is tracked in its own entry; tick this
  box when all of them are done:
  - ~~No way to switch the speech bubble off~~ and ~~no `onTap` callback~~: done, see "Done".
  - ~~The mood scale only goes from cold to hot~~: done, mood, weather and tint are separate (0.11.0).
  - ~~The default phrases are about the weather~~: done for the speech phrases, see "Done". The event phrases
    (`first-frost`, `first-summer`, `heat-record`) still are; they belong to "More events" under Planned.

## Done

History from the weather station app, where the package grew before it got its own repo. The package has 104
species today.

### Moodmates

- [x] **Species**, in the order they were added. Each has its own trademark and follows the five moods:
  - Lion, turtle and capybara (broad snout, eyes high on the head).
  - Panda (eye rings, white X eyes when frozen) and dragon (horns, fire breath when warm, ice breath when
    frozen).
  - Pets: rabbit (long ears) and hamster (puffed cheeks).
  - Africa: elephant (trunk, fan ears), hippo (wide snout, open mouth when warm) and meerkat (upright
    guard pose).
  - Asia: tiger (stripes) and red panda (ringed bushy tail).
  - South America: llama (long neck, snooty face) and sloth (hangs upside down from a branch).
  - Polar regions: seal and polar bear.
  - Australia: kangaroo (pouch with a joey), koala (big fluffy ears and nose), platypus (duck bill) and wombat
    (flat head, big nose). They are drawn once, in the newer style, and have no separate v2.
  - Farm: pig (snout, curly tail), cow (patches, horns), chicken (comb, beak, wings) and sheep (wool cloud). Also
    drawn once, without a separate v2.
  - Mythical creatures: unicorn (spiral horn, rainbow mane tinted by mood), phoenix (flame feathers, spread wings)
    and mermaid (long hair, scaled tail), drawn once. The dragon moved there from Asia.
  - Humans: boy, girl, man, woman, grandfather and grandmother, drawn once. The children are a bit smaller,
    the grandparents wear round glasses.
  - More for Africa: giraffe (long neck, patches), zebra (stripes, mane) and monkey (big ears, curled tail, banana),
    drawn once.
  - Creepy crawlies: bee (stripes, sting), ladybug (spotted shell), butterfly (patterned wings) and snail
    (spiral shell), drawn once.
  - More for the farm: horse (mane, blaze), goat (curved horns, beard), duck (flat bill, webbed feet) and donkey
    (long ears), drawn once.
  - More pets: mouse (big ears, long tail), guinea pig (three-colored coat) and budgie (hooked beak, perch),
    drawn once.
  - Also Africa: crocodile (long snout, teeth, spiked tail) and flamingo (curved neck, one leg), drawn once.
  - More mythical creatures: yeti (shaggy fur, big feet), griffin (eagle head, lion body) and fairy (wings,
    wand), drawn once.
  - Nature: hedgehog (spines with a gradient), owl (huge round eyes) and fox (white-tipped tail).
  - More for nature: squirrel (bushy tail, acorn), deer (antlers, spots), raccoon (eye mask, ringed tail), wolf
    (pointed ears, bushy cheeks) and bat (wings, fangs), drawn once.
  - More for the polar regions: walrus (tusks, whisker pads), reindeer (large antlers, neck ruff) and arctic fox
    (white coat, bushy tail), drawn once.
  - More for Asia: orangutan (long arms, wide cheeks), peacock (fan of eyed feathers) and snow leopard
    (rosettes, thick tail), drawn once.
  - Sea: shark, whale (water spout when warm), seahorse (upright pose), dolphin (always smiling),
    pufferfish and jellyfish. The package later added more whales, fish and the octopus.
  - Dinosaurs: T-Rex, triceratops, stegosaurus, brachiosaurus, pteranodon and ankylosaurus were drawn, but
    not finished at first.
  - Christmas, a category of its own: Santa, snowman, gingerbread man, elf, angel and Christmas tree, drawn once.
  - Robots, a category of its own: tin, orb, screen, track and scout robot and a robot dog, drawn once.
- [x] **Feet for all animals.** Cat, dog and frog got flat foot ovals at the bottom like the penguin.
- [x] **Species categories** for pickers and overviews: pets, Africa, Asia, South America, Antarctica (renamed to polar regions later),
  nature & worldwide, sea and dinosaurs. Every species is in exactly one (`PET_CATEGORIES`, `petCategoryOf()`,
  `petTypesIn()`, `categoryNames` in `PetMessages`). The demo and the README picture show them grouped (0.3.0).
  Judgement calls: the dragon was in Asia until the mythical creatures got their own group, the piranha is in
  South America (it lives in rivers there, not in the sea), the polar bear was in Antarctica as in the weather
  station app until the category became "polar regions", narwhal and beluga in the sea.
- [x] Unfinished species are marked "coming soon" instead of being removed (`COMING_SOON_PET_TYPES`): the six
  dinosaurs in 0.1.3, elephant, capybara, polar bear, bear and hedgehog in 0.3.0.
- [x] **New hedgehog.** The old drawing looked like a dinosaur. The hedgehog was redrawn: round spines and paw soles. It is no longer
  "coming soon" (0.6.0).
- [x] **New capybara.** Redrawn sitting and facing front, with a large dark muzzle. It is no longer
  "coming soon" (0.6.0).
- [x] **New elephant.** Redrawn sitting, with the trunk in the middle, visible hind legs and no tusks. It is
  no longer "coming soon" (0.6.0).
- [x] **New bear and polar bear.** Redrawn with two different shapes instead of one shape in two colors.
  Neither is "coming soon" any more (0.6.0).
- [x] **New T-Rex.** Redrawn with a large round head, tiny arms and small teeth. No fire or ice breath any more.
  It is no longer "coming soon" (0.6.0).
- [x] **New triceratops.** Redrawn with a round frill, three horns and visible hind legs. It is no longer
  "coming soon" (0.6.0).
- [x] **New stegosaurus.** Redrawn from the side, with plates along the back and two tail spikes. It is wider
  than most animals and no longer "coming soon" (0.6.0).
- [x] **New brachiosaurus.** Redrawn with head, neck and body in a flowing shape and visible hind legs. It is no
  longer "coming soon" (0.6.0).
- [x] **New pteranodon.** Redrawn with spread wings, a long crest and a beak without a separate mouth. It is no
  longer "coming soon" (0.6.0).
- [x] **New ankylosaurus.** Redrawn with a round shell, small mirrored spikes and a tail club. With it, no
  species is "coming soon" any more (0.6.0).
- [x] **Display name "T-Rex".** `petNames.trex` is "T-Rex" instead of "T. rex" (English and German). The internal
  type stays `trex`, so the API does not change (0.6.0).
- [x] **A second design, "v2", next to the current one (0.7.0).** The current drawings stay available as "v1". v2
  follows the style of the animals redrawn for 0.6.0 and is chosen with the `design` prop (`Moodmate`,
  `MoodmateSprite`) and in the demo. `designsOf(type)` lists the versions of a species.
- [x] **A species belongs to the design it was added in.** Species drawn only once in the newer style count as
  `v2`, not `v1`. Pickers, demo and overview pictures show a species from that design on. The library still draws it
  for `design="v1"`, so apps never show an empty spot.
- [x] **The newest design is the default** (0.11.0), in the library and the demo. Apps that want the old drawings
  pass `design="v1"`.
- [x] **The drawings from before 0.6.0 are back as "v1".** Hedgehog, capybara, elephant, bear, polar bear and the six
  dinosaurs were overwritten when they were redrawn for 0.6.0. The old drawings come back as `v1` (the default then), the
  redrawn ones are their `v2`. Now every species has both versions. Note that `design="v1"` shows the old drawings
  of these eleven species again, unlike 0.6.0 and 0.7.0.

- [x] **Clothing to choose (0.10.0).** `outfit` puts a beanie, sun hat, crown or bow, sunglasses or round glasses
  and a scarf on every species; `effects` adds snow, icicles, sun or sweat. No mood dresses the animal by itself.
- [x] **Mood, weather and tint as separate choices (0.11.0).** `mood` is only the face (neutral, happy, sad,
  angry, cold, frozen), `weather` (frozen, cold, warm, hot) brings the effects, shivering and weather phrases,
  `tint` (blue, yellow) colours the figure. All species in `v1` and `v2`.
- [x] **Every `v2` species reviewed one by one (1.0.0).** Beanies and sun hats are fitted per species and leave the
  glasses visible, parts that stuck out under them are hidden, and scarves sit higher with a dark outline. The
  scarf ends in a loose, fringed tail instead of a knot (also in `v1`).
- [x] **Something to hold (1.1.0).** `outfit.hand` gives every `v2` species a microphone or an umbrella, one at a
  time, placed per species.
- [x] **A chef hat (1.2.0).** `outfit.head` also takes `'chef-hat'`. Band width, puff width and
  height are set per `v2` species (`chefBand`, `chefPuff`, `chefLift` in `src/anchors.ts`); the `v1` drawings were
  not fitted one by one.
- [x] **Knitting (1.2.0).** `outfit.hand` also takes `'knitting'`: a ball of yarn with two crossed
  needles. It sits at the species' `hand` position unless `knitting` in `src/anchors.ts` says otherwise.
- [x] **Christmas figures and robots (1.2.0).** Two new categories, `christmas` and `robots`, with six species each.
  They are drawn once, as `v2`. Faces on a dark ground can set their line color (`ink` in `src/anchors.ts`).
- [x] **Rain and fog (1.3.0).** `weather` also takes `'rain'` and `'fog'`, and both are effects too. They
  stand beside the cold-to-hot scale: no shivering, but own phrases.
- [x] **Wind and thunderstorm (1.3.0).** `weather` also takes `'wind'` (leaves and gusts, the moodmate
  sways) and `'storm'` (thundercloud, lightning and rain, it shivers). The effect `'storm'` is the cloud alone.

### Package and project

- [x] **Publish to npm from a workflow.** A version tag uploads the package to npm as a staged version, without a
  token (trusted publishing). It becomes public after approval with 2FA on npmjs.com, so nothing goes online
  unattended. See "Releasing" in the README.
- [x] **The demo shows an animal enlarged** when it is tapped, with its own mood buttons (0.6.0). The arrow keys (and two buttons) page through the animals in the order of the overview.
- [x] **Animals start moving and talking sooner,** and the speech bubble has a border and a visible tail. Ears,
  snouts and fins are no longer cut off at the edge of the drawing, and whales and the shark show their icicles
  (0.6.0).
- [x] **The animal talks when tapped.** A tap shows a bubble with a phrase for the current mood and makes
  the animal hop. A running clear timer is reset, so the bubble always stays 4.5 s. (`Moodmate`)
- [x] **Mood history.** A small bar under the animal shows how long it was in which mood today.
  (`MoodHistoryBar`)
- [x] A live demo page (`demo/index.html`, published with GitHub Pages). 0.1.2 contains the page, the
  Pages workflow came after it. Grouped by category since 0.3.0; the animals are alive and tappable by default (the "Living" checkbox is gone).
- [x] A picture of all species in the README (`docs/moodmates.svg`), kept current by a test.
- [x] The speech bubble sits at the same place relative to the body for every species (0.1.2).
- [x] **`talk` and `onTap` props on `Moodmate`.** `talk={false}` stops the speech from time to time and the
  bubble on a tap (events still show theirs); `onTap` is called on every tap (0.2.0).
- [x] **GitHub releases are created by a workflow.** Pushing a tag `v*` runs `.github/workflows/release.yml`:
  it checks the tag against `package.json` and `master`, then creates the release with generated notes.
  The steps are in the README under "Releasing". First used for `v0.3.1`; the repository only, not part of
  the package.
- [x] **Speech phrases that are not about the weather.** Nine weather lines of the default phrases (spring,
  autumn, sunscreen, lake, barbecue, "lovely weather") were rewritten as comfort phrases; a test keeps weather
  words out of `speech`. The event phrases are still weather themed (0.3.1).
- [x] **German as a second built-in language.** `language="de"` on `Moodmate`, `MoodmateSprite` and
  `MoodHistoryBar` (`MESSAGES_DE`, `LANGUAGES`): phrases, mood names, species and category names and screen
  reader labels. The demo has a language switch. (0.4.0).
- [x] **Own sentence on demand: the `say` prop on `Moodmate`.** `say={{ text, duration? }}` shows the sentence in
  the bubble (4.5 s by default) and hops once. A new object shows it again, also with the same text (like
  `event`); it replaces a running bubble and works with `talk={false}`. The text is not translated. A ref
  method (`ref.current.say(...)`) was left out; it can be added later without changing the prop (0.5.0).
- [x] **Readable legend and name tag on light backgrounds.** The defaults of `--mm-legend-color` and
  `--mm-name-color` are the page's text color, toned down, instead of semi-transparent white (0.2.1).

## Decisions made (why it looks like this)

**The package knows moods, not data.**
`Moodmate`, `MoodmateSprite` and `MoodHistoryBar` take moods and weathers. Which temperature, score or event
leads to which of them is decided by the app that uses the package. There is deliberately no `temperature` prop
(a test enforces that the word does not appear in the source). Reason: the thresholds are an opinion of the
app, and the same animals should work for other data.

**The weather is a four-step cold-to-hot scale plus rain, fog, wind and thunderstorm, there are six faces.**
`mood` chooses the face, `weather` what happens around the animal.

**English is the default language, German is built in, other languages are passed in.**
The package ships English (`MESSAGES_EN`, the default) and German (`MESSAGES_DE`), chosen with the `language`
prop. Up to 0.3.1 it shipped English only and left every translation to the app; German was added later. Any other
language is still a `PetMessages` object passed as `messages`, and the app owns its translations and its
personality. The order is: your own
`messages`, then the chosen language, then English. A language the package does not know falls back to English.

**The 104 species are internal.**
They are chosen with the required `type` prop. Every public animal would be a compatibility promise, so
animals can be added, renamed or redrawn without breaking anyone. `MoodmateSprite` is the static picture
(no timers, no bubble, no name) for lists, avatars and pickers.

**Unfinished animals stay usable and are marked "coming soon".**
Species that are not finished yet (none today)
stay in `ALL_PET_TYPES` and keep working, so nobody who already uses them breaks. They are listed in `COMING_SOON_PET_TYPES`, shown blurred with a note
in the demo and the README picture, and left out of `randomPetType()`. Removing them would have been an API
break, and a separate long-lived branch would drift away from the rest of the code.

**`type` is required on `Moodmate` and `MoodmateSprite`.**
No hidden default species. An unknown `type` at runtime still falls back to the cat instead of crashing,
because stored settings can contain species from older versions.

**`moodmates/core` has no React and no CSS.**
Species list, moods, event kinds and texts can be used on a server. A test enforces that its module graph
imports no packages.

**Self-contained styling.**
`moodmates/styles.css`, classes prefixed `mm-`, `prefers-reduced-motion` respected, two CSS variables
(`--mm-name-color`, `--mm-legend-color`). No Tailwind needed.

**Version 1.0.0 after the review of all 92 species.**
The API changed several times during 0.x. With `1.0.0` it is a promise of stability: a breaking change needs a new
major version. The event kinds are still about the weather; new ones can be added in a minor version.
