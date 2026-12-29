// Zuordnung Tierart -> Zeichnung. Die Tiere sind nicht öffentlich exportiert, nur diese
// Zuordnung kennt sie. Der Typ Record<PetType, ...> erzwingt, dass jede Tierart eine Zeichnung hat.
import type { ComponentType } from 'react';
import type { PetType } from './pets';
import type { AnimalProps } from './shared';
import { Ankylosaurus } from './animals/Ankylosaurus';
import { Bear } from './animals/Bear';
import { Beluga } from './animals/Beluga';
import { BlueWhale } from './animals/BlueWhale';
import { Brachiosaurus } from './animals/Brachiosaurus';
import { Capybara } from './animals/Capybara';
import { Cat } from './animals/Cat';
import { Clownfish } from './animals/Clownfish';
import { Dolphin } from './animals/Dolphin';
import { Dog } from './animals/Dog';
import { Dragon } from './animals/Dragon';
import { PolarBear } from './animals/PolarBear';
import { Elephant } from './animals/Elephant';
import { Meerkat } from './animals/Meerkat';
import { Owl } from './animals/Owl';
import { Sloth } from './animals/Sloth';
import { Frog } from './animals/Frog';
import { Fox } from './animals/Fox';
import { Shark } from './animals/Shark';
import { Hamster } from './animals/Hamster';
import { Rabbit } from './animals/Rabbit';
import { Hedgehog } from './animals/Hedgehog';
import { KillerWhale } from './animals/KillerWhale';
import { Octopus } from './animals/Octopus';
import { Pufferfish } from './animals/Pufferfish';
import { Llama } from './animals/Llama';
import { Lion } from './animals/Lion';
import { Narwhal } from './animals/Narwhal';
import { Hippo } from './animals/Hippo';
import { BlueTang } from './animals/BlueTang';
import { Panda } from './animals/Panda';
import { Penguin } from './animals/Penguin';
import { Piranha } from './animals/Piranha';
import { SpermWhale } from './animals/SpermWhale';
import { Pteranodon } from './animals/Pteranodon';
import { Jellyfish } from './animals/Jellyfish';
import { Seal } from './animals/Seal';
import { RedPanda } from './animals/RedPanda';
import { Seahorse } from './animals/Seahorse';
import { Starfish } from './animals/Starfish';
import { Stegosaurus } from './animals/Stegosaurus';
import { Trex } from './animals/Trex';
import { Tiger } from './animals/Tiger';
import { Triceratops } from './animals/Triceratops';
import { Turtle } from './animals/Turtle';
import { Kangaroo } from './animals/Kangaroo';
import { Koala } from './animals/Koala';
import { Platypus } from './animals/Platypus';
import { Wombat } from './animals/Wombat';
import { Pig } from './animals/Pig';
import { Cow } from './animals/Cow';
import { Chicken } from './animals/Chicken';
import { Sheep } from './animals/Sheep';
import { Unicorn } from './animals/Unicorn';
import { Phoenix } from './animals/Phoenix';
import { Mermaid } from './animals/Mermaid';
import { Boy, Girl, Man, Woman, Grandfather, Grandmother } from './animals/Humans';
import { Giraffe } from './animals/Giraffe';
import { Zebra } from './animals/Zebra';
import { Monkey } from './animals/Monkey';
import { Bee } from './animals/Bee';
import { Ladybug } from './animals/Ladybug';
import { Butterfly } from './animals/Butterfly';
import { Snail } from './animals/Snail';
import { Horse } from './animals/Horse';
import { Goat } from './animals/Goat';
import { Duck } from './animals/Duck';
import { Donkey } from './animals/Donkey';
import { Squirrel } from './animals/Squirrel';
import { Deer } from './animals/Deer';
import { Raccoon } from './animals/Raccoon';
import { Wolf } from './animals/Wolf';
import { Bat } from './animals/Bat';
import { Walrus } from './animals/Walrus';
import { Reindeer } from './animals/Reindeer';
import { ArcticFox } from './animals/ArcticFox';
import { Orangutan } from './animals/Orangutan';
import { Peacock } from './animals/Peacock';
import { SnowLeopard } from './animals/SnowLeopard';
import { Mouse } from './animals/Mouse';
import { GuineaPig } from './animals/GuineaPig';
import { Budgie } from './animals/Budgie';
import { Crocodile } from './animals/Crocodile';
import { Flamingo } from './animals/Flamingo';
import { Yeti } from './animals/Yeti';
import { Griffin } from './animals/Griffin';
import { Fairy } from './animals/Fairy';
import { Santa } from './animals/Santa';
import { Snowman } from './animals/Snowman';
import { Gingerbread } from './animals/Gingerbread';
import { Elf } from './animals/Elf';
import { Angel } from './animals/Angel';
import { ChristmasTree } from './animals/ChristmasTree';
import { TinRobot } from './animals/TinRobot';
import { OrbRobot } from './animals/OrbRobot';
import { ScreenRobot } from './animals/ScreenRobot';
import { RoboDog } from './animals/RoboDog';
import { TrackRobot } from './animals/TrackRobot';
import { ScoutRobot } from './animals/ScoutRobot';
import { CatV2 } from './animals/v2/Cat';
import { DragonV2 } from './animals/v2/Dragon';
import { PandaV2 } from './animals/v2/Panda';
import { RedPandaV2 } from './animals/v2/RedPanda';
import { TigerV2 } from './animals/v2/Tiger';
import { DogV2 } from './animals/v2/Dog';
import { HamsterV2 } from './animals/v2/Hamster';
import { FoxV2 } from './animals/v2/Fox';
import { FrogV2 } from './animals/v2/Frog';
import { OwlV2 } from './animals/v2/Owl';
import { TurtleV2 } from './animals/v2/Turtle';
import { HippoV2 } from './animals/v2/Hippo';
import { BlueTangV2 } from './animals/v2/BlueTang';
import { ClownfishV2 } from './animals/v2/Clownfish';
import { JellyfishV2 } from './animals/v2/Jellyfish';
import { OctopusV2 } from './animals/v2/Octopus';
import { PufferfishV2 } from './animals/v2/Pufferfish';
import { SeahorseV2 } from './animals/v2/Seahorse';
import { StarfishV2 } from './animals/v2/Starfish';
import { BelugaV2 } from './animals/v2/Beluga';
import { BlueWhaleV2 } from './animals/v2/BlueWhale';
import { DolphinV2 } from './animals/v2/Dolphin';
import { KillerWhaleV2 } from './animals/v2/KillerWhale';
import { NarwhalV2 } from './animals/v2/Narwhal';
import { SharkV2 } from './animals/v2/Shark';
import { SpermWhaleV2 } from './animals/v2/SpermWhale';
import { LionV2 } from './animals/v2/Lion';
import { LlamaV2 } from './animals/v2/Llama';
import { PenguinV2 } from './animals/v2/Penguin';
import { PiranhaV2 } from './animals/v2/Piranha';
import { SealV2 } from './animals/v2/Seal';
import { SlothV2 } from './animals/v2/Sloth';
import { MeerkatV2 } from './animals/v2/Meerkat';
import { RabbitV2 } from './animals/v2/Rabbit';
import { ElephantV2 } from './animals/v2/Elephant';
import { CapybaraV2 } from './animals/v2/Capybara';
import { BearV2 } from './animals/v2/Bear';
import { PolarBearV2 } from './animals/v2/PolarBear';
import { HedgehogV2 } from './animals/v2/Hedgehog';
import { TrexV2 } from './animals/v2/Trex';
import { TriceratopsV2 } from './animals/v2/Triceratops';
import { StegosaurusV2 } from './animals/v2/Stegosaurus';
import { BrachiosaurusV2 } from './animals/v2/Brachiosaurus';
import { PteranodonV2 } from './animals/v2/Pteranodon';
import { AnkylosaurusV2 } from './animals/v2/Ankylosaurus';
import type { PETS_WITH_V2 } from './designs';

export const PET_COMPONENTS: Record<PetType, ComponentType<AnimalProps>> = {
  cat: Cat,
  dog: Dog,
  rabbit: Rabbit,
  hamster: Hamster,
  penguin: Penguin,
  frog: Frog,
  turtle: Turtle,
  lion: Lion,
  capybara: Capybara,
  panda: Panda,
  dragon: Dragon,
  elephant: Elephant,
  hippo: Hippo,
  meerkat: Meerkat,
  bear: Bear,
  tiger: Tiger,
  'red-panda': RedPanda,
  'polar-bear': PolarBear,
  seal: Seal,
  llama: Llama,
  sloth: Sloth,
  hedgehog: Hedgehog,
  owl: Owl,
  fox: Fox,
  trex: Trex,
  triceratops: Triceratops,
  stegosaurus: Stegosaurus,
  brachiosaurus: Brachiosaurus,
  pteranodon: Pteranodon,
  ankylosaurus: Ankylosaurus,
  shark: Shark,
  piranha: Piranha,
  'blue-whale': BlueWhale,
  'sperm-whale': SpermWhale,
  'killer-whale': KillerWhale,
  beluga: Beluga,
  narwhal: Narwhal,
  dolphin: Dolphin,
  clownfish: Clownfish,
  'blue-tang': BlueTang,
  pufferfish: Pufferfish,
  jellyfish: Jellyfish,
  seahorse: Seahorse,
  starfish: Starfish,
  octopus: Octopus,
  kangaroo: Kangaroo,
  koala: Koala,
  platypus: Platypus,
  wombat: Wombat,
  pig: Pig,
  cow: Cow,
  chicken: Chicken,
  sheep: Sheep,
  unicorn: Unicorn,
  phoenix: Phoenix,
  mermaid: Mermaid,
  boy: Boy,
  girl: Girl,
  man: Man,
  woman: Woman,
  grandfather: Grandfather,
  grandmother: Grandmother,
  giraffe: Giraffe,
  zebra: Zebra,
  monkey: Monkey,
  bee: Bee,
  ladybug: Ladybug,
  butterfly: Butterfly,
  snail: Snail,
  horse: Horse,
  goat: Goat,
  duck: Duck,
  donkey: Donkey,
  squirrel: Squirrel,
  deer: Deer,
  raccoon: Raccoon,
  wolf: Wolf,
  bat: Bat,
  walrus: Walrus,
  reindeer: Reindeer,
  'arctic-fox': ArcticFox,
  orangutan: Orangutan,
  peacock: Peacock,
  'snow-leopard': SnowLeopard,
  mouse: Mouse,
  'guinea-pig': GuineaPig,
  budgie: Budgie,
  crocodile: Crocodile,
  flamingo: Flamingo,
  yeti: Yeti,
  griffin: Griffin,
  fairy: Fairy,
  santa: Santa,
  snowman: Snowman,
  gingerbread: Gingerbread,
  elf: Elf,
  angel: Angel,
  'christmas-tree': ChristmasTree,
  'tin-robot': TinRobot,
  'orb-robot': OrbRobot,
  'screen-robot': ScreenRobot,
  'robo-dog': RoboDog,
  'track-robot': TrackRobot,
  'scout-robot': ScoutRobot,
};

// Zweite Zeichnung; der Typ erzwingt, dass PETS_WITH_V2 und diese Zuordnung zusammenpassen.
export const PET_COMPONENTS_V2: Record<(typeof PETS_WITH_V2)[number], ComponentType<AnimalProps>> = {
  cat: CatV2,
  dog: DogV2,
  rabbit: RabbitV2,
  hamster: HamsterV2,
  lion: LionV2,
  hippo: HippoV2,
  meerkat: MeerkatV2,
  panda: PandaV2,
  dragon: DragonV2,
  tiger: TigerV2,
  'red-panda': RedPandaV2,
  llama: LlamaV2,
  sloth: SlothV2,
  piranha: PiranhaV2,
  penguin: PenguinV2,
  seal: SealV2,
  frog: FrogV2,
  turtle: TurtleV2,
  owl: OwlV2,
  fox: FoxV2,
  clownfish: ClownfishV2,
  'blue-tang': BlueTangV2,
  pufferfish: PufferfishV2,
  seahorse: SeahorseV2,
  jellyfish: JellyfishV2,
  starfish: StarfishV2,
  octopus: OctopusV2,
  dolphin: DolphinV2,
  shark: SharkV2,
  'blue-whale': BlueWhaleV2,
  'killer-whale': KillerWhaleV2,
  'sperm-whale': SpermWhaleV2,
  beluga: BelugaV2,
  narwhal: NarwhalV2,
  elephant: ElephantV2,
  capybara: CapybaraV2,
  bear: BearV2,
  'polar-bear': PolarBearV2,
  hedgehog: HedgehogV2,
  trex: TrexV2,
  triceratops: TriceratopsV2,
  stegosaurus: StegosaurusV2,
  brachiosaurus: BrachiosaurusV2,
  pteranodon: PteranodonV2,
  ankylosaurus: AnkylosaurusV2,
};
