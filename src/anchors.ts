// Wo bei jeder Zeichnung Kopfbedeckung und Brille sitzen, in Koordinaten der viewBox.
// Schal und Extras brauchen das nicht: sie stehen schon in jeder Zeichnung.
import type { PetType } from './pets';

/** Eigene Maße einer Kopfbedeckung, wo die üblichen die Haare nicht verdecken */
interface HeadFit { y: number; w: number; height: number }

export interface Anchor {
  /** Mund als [Mitte x, Mitte y, halbe Breite]; fehlt bei Schnäbeln, Rüsseln und Walen */
  mouth?: [number, number, number];
  /** Augen auf dunklen Flecken brauchen helle Linien */
  darkEyes?: boolean;
  /** Linienfarbe des ganzen Gesichts, etwa auf einem Visier, sonst die Umrissfarbe */
  ink?: string;
  /** Schweißtropfen, wo er über dem linken Auge nicht auf der Stirn läge */
  sweat?: [number, number];
  /** Scheitel: Mitte und Höhe, dazu die Breite, die eine Mütze überspannt */
  head: { x: number; y: number; w: number; bow?: [number, number]; capY?: number; beanie?: HeadFit; hat?: HeadFit; chefBand?: number; chefLift?: number; chefPuff?: number };
  /** Augen von links nach rechts (bei Seitenansichten nur eines) und Radius eines Brillenglases */
  eyes: [number, number][];
  lens: number;
  /** Wo er etwas hält: Griffpunkt für Mikrofon und Schirm; links der Mitte wird gespiegelt */
  hand?: [number, number];
  /** Eigener Griffpunkt für den Schirm, wo er nicht auf der Seite des Mikrofons stehen kann */
  umbrella?: [number, number];
  /** Eigene Stelle fürs Strickzeug, sonst `hand` */
  knitting?: [number, number];
  /** Kleineres Strickzeug, wo es sonst das Gesicht verdeckt */
  knittingScale?: number;
  /** Neigung des Mikrofons zum Gesicht in Grad, wo die üblichen 22 nicht passen */
  micTilt?: number;
  /** Neigung des Schirms in Grad (negativ nach links), wo er direkt am Griffpunkt ansetzen soll */
  umbrellaTilt?: number;
  /** Schirm um so viel seitlich verschoben, negativ nach links */
  umbrellaShift?: number;
  /** false, wenn die Brillenbügel hinter Schlappohren verschwinden */
  temples?: boolean;
}

export const ANCHORS: Record<PetType, { v1?: Anchor; v2?: Anchor }> = {
  cat: {
    v1: { mouth: [35, 47, 12], head: { x: 32, y: 15, w: 30 }, eyes: [[23.5, 33.5], [42.5, 33.5]], lens: 6.5 },
    v2: { mouth: [33, 46, 6], hand: [33, 71], knitting: [33, 69], head: { chefLift: 3, x: 33, y: 18, w: 26, beanie: { y: 20, w: 34, height: 22 }, hat: { y: 21.5, w: 41, height: 23 } }, eyes: [[24, 33.5], [42, 33.5]], lens: 5.6 },
  },
  dog: {
    v1: { mouth: [35, 48, 12], sweat: [22.5, 22.5], head: { x: 32, y: 15, w: 27.5 }, eyes: [[23, 32], [41, 32]], lens: 5.5 },
    v2: { mouth: [33, 46.5, 6], sweat: [25.5, 22.5], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 16, w: 23.5, hat: { y: 17.5, w: 40, height: 22 } }, eyes: [[24.5, 32], [41.5, 32]], lens: 5.5, temples: false },
  },
  rabbit: {
    v1: { mouth: [32, 46, 5], head: { x: 32, y: 19, w: 23.5, capY: 18.5 }, eyes: [[26.5, 33], [37.5, 33]], lens: 4 },
    v2: { mouth: [33, 49, 6], hand: [33, 71], knitting: [33, 69], umbrellaShift: -5, head: { chefLift: 3, x: 33, y: 23.5, w: 22, capY: 22.5, beanie: { y: 24.5, w: 30, height: 21 }, hat: { y: 26, w: 36, height: 21 } }, eyes: [[25, 37], [41, 37]], lens: 5.5 },
  },
  hamster: {
    v1: { mouth: [33, 45, 5], sweat: [25.5, 20.5], head: { x: 33, y: 17, w: 28, capY: 14.5 }, eyes: [[28.5, 29], [37.5, 29]], lens: 3.5 },
    v2: { mouth: [33, 45, 6], sweat: [21, 23], hand: [33, 71], knitting: [33, 69], umbrellaShift: -8, head: { chefBand: 16, chefPuff: 19, x: 33, y: 18, w: 26, hat: { y: 20.3, w: 41, height: 22 } }, eyes: [[24, 33], [42, 33]], lens: 5.5 },
  },
  penguin: {
    v1: { mouth: [32, 42.5, 3], head: { x: 32, y: 17, w: 16, capY: 15.5 }, eyes: [[26, 30], [38, 30]], lens: 4.5 },
    v2: { hand: [52, 60], knitting: [52, 65], micTilt: 50, head: { x: 33, y: 13, w: 25, beanie: { y: 15, w: 38, height: 20 }, hat: { y: 16.5, w: 46, height: 21 } }, eyes: [[25, 31], [41, 31]], lens: 5.5 },
  },
  frog: {
    v1: { mouth: [31, 52, 15], sweat: [28, 28.5], head: { x: 32, y: 15, w: 27.5, capY: 14.5 }, eyes: [[20, 29], [44, 29]], lens: 5.5 },
    v2: { mouth: [33, 48, 12], sweat: [30, 28], hand: [33, 71], knitting: [33, 69], head: { chefLift: 4, x: 33, y: 15, w: 28, capY: 14.5 }, eyes: [[22, 29], [44, 29]], lens: 5.5 },
  },
  turtle: {
    v1: { mouth: [33, 37, 9], sweat: [32, 22.5], head: { x: 32, y: 17, w: 17, capY: 12.5 }, eyes: [[26, 27], [38, 27]], lens: 4.5 },
    v2: { mouth: [33, 39, 6], sweat: [26.5, 19], hand: [48, 66], head: { chefBand: 18, x: 33, y: 13, w: 24.5, beanie: { y: 13, w: 33, height: 19 }, hat: { y: 15, w: 40, height: 20 } }, eyes: [[24, 28], [42, 28]], lens: 5.5 },
  },
  lion: {
    v1: { mouth: [34, 51, 12], sweat: [22, 23.5], head: { x: 32, y: 24, w: 21, capY: 19.5 }, eyes: [[24.5, 34], [39.5, 34]], lens: 5.5 },
    v2: { mouth: [33, 47, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 21, w: 21, capY: 18.5, beanie: { y: 18.5, w: 34, height: 21 }, hat: { y: 20, w: 43, height: 22 } }, eyes: [[25, 33], [41, 33]], lens: 5.5 },
  },
  capybara: {
    v1: { mouth: [33, 42, 9], sweat: [32, 25.5], head: { x: 33, y: 14, w: 22, capY: 12.5 }, eyes: [[24, 27], [42, 27]], lens: 5.5 },
    v2: { mouth: [33, 46.5, 6], sweat: [20.5, 25.5], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 21, w: 26.5, capY: 20.5, beanie: { y: 19, w: 33, height: 18 }, hat: { y: 20, w: 40, height: 19 } }, eyes: [[21, 35], [45, 35]], lens: 5.5 },
  },
  panda: {
    v1: { mouth: [32, 44, 6], darkEyes: true, head: { x: 32, y: 15, w: 26 }, eyes: [[25, 31], [39, 31]], lens: 5.5 },
    v2: { mouth: [33, 47, 6], darkEyes: true, hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 18, w: 26, beanie: { y: 19, w: 40, height: 23 }, hat: { y: 20.5, w: 45, height: 22 } }, eyes: [[24, 34], [42, 34]], lens: 5.5 },
  },
  dragon: {
    v1: { mouth: [32, 46, 5], head: { x: 32, y: 13, w: 26 }, eyes: [[25, 30], [39, 30]], lens: 5.5 },
    v2: { mouth: [33, 46.5, 6], sweat: [22, 21], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 17, w: 24.5, beanie: { y: 16, w: 37, height: 20 }, hat: { y: 17, w: 44, height: 20 } }, eyes: [[24, 31.5], [42, 31.5]], lens: 5.5 },
  },
  elephant: {
    v1: { sweat: [32, 25.5], head: { x: 32, y: 20, w: 19.5, capY: 15.5 }, eyes: [[26.5, 30], [37.5, 30]], lens: 4 },
    v2: { sweat: [26.5, 25], hand: [33, 71], knitting: [33, 69], head: { chefBand: 16, x: 33, y: 18.5, w: 23 }, eyes: [[23.5, 34], [42.5, 34]], lens: 5.5 },
  },
  hippo: {
    v1: { mouth: [33, 54, 9], sweat: [28, 23], head: { x: 32, y: 16, w: 22, capY: 14.5 }, eyes: [[24, 29], [40, 29]], lens: 5.5 },
    v2: { mouth: [33, 50, 6], sweat: [29, 22], hand: [33, 74.5], knitting: [33, 69], umbrella: [33, 71], head: { x: 33, y: 17, w: 28, capY: 14.5, beanie: { y: 12.5, w: 35, height: 20 }, hat: { y: 14.5, w: 38, height: 19 } }, eyes: [[25, 29], [41, 29]], lens: 5.5 },
  },
  meerkat: {
    v1: { mouth: [32, 36, 6], head: { x: 32, y: 14, w: 17, capY: 11.5 }, darkEyes: true, eyes: [[25, 26], [39, 26]], lens: 5.5 },
    v2: { mouth: [33, 39.5, 6], sweat: [30, 18.5], hand: [33, 60], umbrellaShift: -5, head: { x: 33, y: 13, w: 19.5, capY: 12, beanie: { y: 10, w: 31, height: 19 }, hat: { y: 12, w: 31, height: 17 } }, eyes: [[25.5, 26.5], [40.5, 26.5]], lens: 5.5 },
  },
  bear: {
    v1: { mouth: [32, 43, 5], head: { x: 32, y: 17, w: 26, capY: 16.5 }, eyes: [[26.5, 31], [37.5, 31]], lens: 4 },
    v2: { mouth: [33, 46.5, 6], hand: [33, 71], knitting: [33, 69], head: { chefBand: 18.5, x: 33, y: 19, w: 24.5, beanie: { y: 19, w: 34, height: 21 }, hat: { y: 21, w: 41, height: 22 } }, eyes: [[23.5, 34], [42.5, 34]], lens: 5.5 },
  },
  tiger: {
    v1: { mouth: [32, 45, 5], sweat: [23.5, 21], head: { x: 32, y: 18, w: 21, capY: 16.5 }, eyes: [[25.5, 31], [38.5, 31]], lens: 5 },
    v2: { mouth: [33, 46.5, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 18, w: 28, beanie: { y: 18.5, w: 36, height: 21 }, hat: { y: 20, w: 44, height: 22 } }, eyes: [[24.5, 33], [41.5, 33]], lens: 5.5 },
  },
  'red-panda': {
    v1: { mouth: [32, 43, 5], head: { x: 32, y: 18, w: 19.5, capY: 16.5 }, darkEyes: true, eyes: [[24, 31], [40, 31]], lens: 5.5 },
    v2: { mouth: [33, 46.5, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 19, w: 27.5, beanie: { y: 20, w: 40, height: 23 }, hat: { y: 21, w: 44, height: 22 } }, eyes: [[24, 34], [42, 34]], lens: 5.5 },
  },
  'polar-bear': {
    v1: { mouth: [32, 43, 5], head: { x: 32, y: 17, w: 26, capY: 16.5 }, eyes: [[26.5, 31], [37.5, 31]], lens: 4 },
    v2: { mouth: [33, 48, 6], sweat: [21.5, 22.5], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 18, w: 23.5, capY: 17.5, beanie: { y: 17.5, w: 30, height: 18 }, hat: { y: 19, w: 38, height: 19 } }, eyes: [[23.5, 32], [42.5, 32]], lens: 5.5 },
  },
  seal: {
    v1: { mouth: [32, 43, 5], sweat: [29.5, 24], head: { x: 32, y: 20, w: 18, capY: 15.5 }, eyes: [[25.5, 30], [38.5, 30]], lens: 5 },
    v2: { mouth: [33, 46, 6], sweat: [25.5, 21.5], hand: [48, 66], head: { x: 33, y: 15, w: 26, beanie: { y: 15.5, w: 34, height: 19 }, hat: { y: 17, w: 42, height: 20 } }, eyes: [[24, 31], [42, 31]], lens: 5.5 },
  },
  llama: {
    v1: { mouth: [32, 40, 5], head: { x: 32, y: 11, w: 16, capY: 9.5 }, eyes: [[25.5, 24], [38.5, 24]], lens: 5 },
    v2: { mouth: [33, 34.5, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 13, w: 18, capY: 9.5, beanie: { y: 11, w: 31, height: 18 }, hat: { y: 12.5, w: 38, height: 19 } }, eyes: [[25, 24], [41, 24]], lens: 5.5 },
  },
  sloth: {
    v1: { mouth: [33, 51, 9], sweat: [29.5, 33], head: { x: 32, y: 28, w: 18, capY: 24.5 }, darkEyes: true, eyes: [[25.5, 39], [38.5, 39]], lens: 5 },
    v2: { mouth: [33, 50, 6], sweat: [24, 30], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 28, w: 18, capY: 25, beanie: { y: 24, w: 34, height: 19 }, hat: { y: 26, w: 35, height: 18 } }, eyes: [[25.5, 39.5], [40.5, 39.5]], lens: 5.5 },
  },
  hedgehog: {
    v1: { head: { x: 32, y: 40, w: 21, capY: 34.5 }, eyes: [[26, 49], [38, 49]], lens: 4.5 },
    v2: { mouth: [32, 55.9, 2.5], hand: [33, 76], knitting: [33, 69], umbrella: [33, 71], head: { chefBand: 14.5, chefPuff: 17, x: 32, y: 31, w: 23.5 }, eyes: [[24, 46], [40, 46]], lens: 5.5 },
  },
  owl: {
    v1: { sweat: [23, 29.5], head: { x: 32, y: 25, w: 24 }, eyes: [[24, 40], [40, 40]], lens: 5.5 },
    v2: { hand: [52, 65], micTilt: 50, umbrella: [52, 60], head: { chefBand: 20.5, x: 33, y: 21, w: 23.5, beanie: { y: 19, w: 38, height: 20 }, hat: { y: 20, w: 46, height: 22 } }, eyes: [[24.5, 36], [41.5, 36]], lens: 5.5 },
  },
  fox: {
    v1: { mouth: [32, 56, 6], sweat: [32, 34.5], head: { x: 32, y: 29, w: 20, capY: 24.5 }, eyes: [[26, 39], [38, 39]], lens: 4.5 },
    v2: { mouth: [33, 47, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 19, w: 28, capY: 18.5, beanie: { y: 18.5, w: 36, height: 21 }, hat: { y: 20, w: 44, height: 22 } }, eyes: [[24.5, 33], [41.5, 33]], lens: 5.5 },
  },
  trex: {
    v1: { mouth: [28, 46, 7], sweat: [19, 17.5], head: { x: 28, y: 14, w: 28, capY: 13.5 }, eyes: [[21, 28], [35, 28]], lens: 5.5 },
    v2: { mouth: [33, 45, 6], sweat: [24, 18.5], hand: [33, 71], knitting: [33, 69], head: { chefBand: 18.5, x: 33, y: 15, w: 24.5, capY: 14.5, beanie: { y: 14.5, w: 34, height: 19 }, hat: { y: 16, w: 42, height: 20 } }, eyes: [[23.5, 29], [42.5, 29]], lens: 5.5 },
  },
  triceratops: {
    v1: { mouth: [30, 51, 6], head: { x: 30, y: 24, w: 21, capY: 21.5 }, eyes: [[23, 36], [37, 36]], lens: 5.5 },
    v2: { mouth: [33, 50.5, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 19, w: 21 }, eyes: [[24.5, 34], [41.5, 34]], lens: 5.5 },
  },
  stegosaurus: {
    v1: { mouth: [16, 47, 5], sweat: [17, 28.5], head: { x: 17, y: 23.5, w: 17, capY: 18.5 }, eyes: [[12, 33], [22, 33]], lens: 3.5 },
    v2: { mouth: [17, 54, 6], sweat: [18, 32], hand: [36, 69], knitting: [24, 71], micTilt: 46, umbrella: [33.5, 66], umbrellaShift: -2, head: { chefBand: 12, x: 18, y: 32, w: 19.5, capY: 27.5 }, eyes: [[11.5, 42], [24.5, 42]], lens: 5 },
  },
  brachiosaurus: {
    v1: { mouth: [14, 22.3, 4], sweat: [14, 14.5], head: { x: 14, y: 0, w: 16, capY: -1.5 }, eyes: [[9, 13], [19, 13]], lens: 3.5 },
    v2: { mouth: [33, 29, 6], sweat: [30, 11], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 8.5, w: 19.5, capY: 4.5, beanie: { y: 5, w: 28, height: 15 }, hat: { y: 5.5, w: 35, height: 15 } }, eyes: [[26.5, 19], [39.5, 19]], lens: 5 },
  },
  pteranodon: {
    v1: { mouth: [33, 46.3, 5], sweat: [30, 33], head: { x: 28, y: 28, w: 16, capY: 25.5 }, eyes: [[28, 40]], lens: 6.5 },
    v2: { sweat: [30, 21.5], hand: [52, 60], micTilt: 50, head: { x: 33, y: 16, w: 21, capY: 14.5, beanie: { y: 13, w: 34, height: 18 }, hat: { y: 15, w: 34, height: 16 } }, eyes: [[25, 29], [41, 29]], lens: 5.5 },
  },
  ankylosaurus: {
    v1: { mouth: [11, 66.3, 5], sweat: [11.5, 48.5], head: { x: 11.5, y: 45, w: 16, capY: 39.5 }, eyes: [[7, 54], [16, 54]], lens: 3.5 },
    v2: { mouth: [33, 60, 6], hand: [33, 80], knitting: [33, 71], knittingScale: 0.7, umbrella: [33, 71], head: { x: 33, y: 37, w: 22, capY: 34.5, beanie: { y: 33, w: 35, height: 18 }, hat: { y: 35, w: 34, height: 16 } }, eyes: [[24.5, 49], [41.5, 49]], lens: 5.5 },
  },
  shark: {
    v1: { sweat: [39, 46], head: { x: 26.5, y: 47, w: 28, capY: 43 }, eyes: [[26.5, 57.5]], lens: 6.5 },
    v2: { mouth: [23, 54.5, 6], sweat: [27, 29], micTilt: 40, hand: [39, 67], knitting: [47, 69], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 28, w: 28, capY: 24.5 }, eyes: [[15.5, 39], [30.5, 39]], lens: 5.5 },
  },
  piranha: {
    v1: { mouth: [32, 55, 10], sweat: [28.5, 22.5], head: { x: 32, y: 21, w: 27.5, capY: 18.5 }, eyes: [[22, 33], [42, 33]], lens: 5.5 },
    v2: { mouth: [33, 51.5, 6], sweat: [22, 24], hand: [61, 57], micTilt: 90, umbrella: [46, 62], head: { x: 33, y: 16, w: 28, beanie: { y: 15.5, w: 40, height: 20 }, hat: { y: 16.5, w: 48, height: 21 } }, eyes: [[23, 34], [43, 34]], lens: 5.5 },
  },
  'blue-whale': {
    v1: { head: { x: 15, y: 40, w: 20, bow: [15, 43], capY: 36 }, eyes: [[26.6, 56]], lens: 6.5 },
    v2: { mouth: [23, 51.5, 6], sweat: [17.5, 30.8], micTilt: 40, hand: [39, 67], knitting: [47, 68], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 24, w: 26, beanie: { y: 26, w: 34, height: 19 }, hat: { y: 27.5, w: 42, height: 20 } }, eyes: [[15.5, 40], [30.5, 40]], lens: 5.2 },
  },
  'sperm-whale': {
    v1: { head: { x: 35, y: 40, w: 28 }, eyes: [[35, 59]], lens: 6.5 },
    v2: { mouth: [23, 50.5, 6], sweat: [17.5, 29], micTilt: 40, hand: [39, 67], knitting: [47, 68], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 24, w: 28, capY: 23.5, beanie: { y: 22.5, w: 35, height: 19 }, hat: { y: 23.5, w: 43, height: 19 } }, eyes: [[15.5, 38], [30.5, 38]], lens: 5.5 },
  },
  'killer-whale': {
    v1: { head: { x: 25, y: 36, w: 28 }, eyes: [[25, 54.5]], lens: 6.5 },
    v2: { mouth: [23, 51.5, 6], sweat: [22, 31], micTilt: 40, hand: [39, 67], knitting: [47, 68], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 26, w: 28, capY: 23.5 }, eyes: [[15.5, 38], [30.5, 38]], lens: 5.5 },
  },
  beluga: {
    v1: { head: { x: 26.5, y: 23.5, w: 28 }, eyes: [[26.5, 52]], lens: 6.5 },
    v2: { mouth: [23, 51.5, 6], sweat: [17, 29], micTilt: 40, hand: [39, 67], knitting: [47, 68], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 21.5, w: 28 }, eyes: [[15.5, 39], [30.5, 39]], lens: 5.5 },
  },
  narwhal: {
    v1: { head: { x: 54.5, y: 39, w: 28 }, eyes: [[54.5, 56]], lens: 6.5 },
    v2: { mouth: [23, 51.5, 6], sweat: [20.5, 31.5], micTilt: 40, hand: [39, 67], knitting: [47, 68], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 26, w: 28, capY: 25.5, beanie: { y: 26, w: 34, height: 19 }, hat: { y: 27.5, w: 42, height: 20 } }, eyes: [[15.5, 40], [30.5, 40]], lens: 5.5 },
  },
  dolphin: {
    v1: { mouth: [32, 35, 7], sweat: [28, 14.5], head: { x: 32, y: 15, w: 17, capY: 10.5 }, eyes: [[23, 25], [41, 25]], lens: 5.5 },
    v2: { mouth: [12.3, 53, 8.8], sweat: [22, 33], micTilt: 64, hand: [34, 66], knitting: [39, 68], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 27.5, w: 28, capY: 25.5 }, eyes: [[15.5, 40], [30.5, 40]], lens: 5.5 },
  },
  clownfish: {
    v1: { mouth: [16, 46.3, 3], sweat: [25.5, 30.5], head: { x: 19, y: 31, w: 23.5, capY: 25.5 }, eyes: [[19, 40]], lens: 6.5 },
    v2: { mouth: [23, 51.5, 6], sweat: [20.5, 29.5], micTilt: 74, hand: [39, 63], knitting: [47, 66], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 25, w: 28 }, eyes: [[15.5, 40], [30.5, 40]], lens: 5.5 },
  },
  'blue-tang': {
    v1: { mouth: [14, 46.3, 3], sweat: [22, 32], head: { x: 16, y: 27, w: 24.5, capY: 25.5 }, eyes: [[16, 40]], lens: 6.5 },
    v2: { mouth: [23, 51.5, 6], sweat: [19, 29.5], micTilt: 74, hand: [39, 63], knitting: [47, 66], umbrellaTilt: 14, umbrella: [41, 64], head: { x: 23, y: 25, w: 28 }, eyes: [[15.5, 40], [30.5, 40]], lens: 5.5 },
  },
  pufferfish: {
    v1: { mouth: [32, 58, 5], sweat: [31, 32.5], head: { x: 32, y: 31, w: 22, capY: 28.5 }, eyes: [[25, 43], [39, 43]], lens: 5.5 },
    v2: { mouth: [33, 53.5, 6], sweat: [31, 28.5], hand: [54, 61], knitting: [54, 66], micTilt: 62, umbrella: [52, 60], head: { x: 33, y: 25.5, w: 27.5, capY: 24.5, beanie: { y: 23, w: 35, height: 19 } }, eyes: [[23.5, 39], [42.5, 39]], lens: 5.5 },
  },
  jellyfish: {
    v1: { mouth: [32, 45, 6], head: { x: 32, y: 18, w: 23.5 }, eyes: [[25, 36], [39, 36]], lens: 5.5 },
    v2: { mouth: [33, 40.5, 6], sweat: [22.5, 22.5], hand: [52, 61], micTilt: 36, umbrella: [52, 60], head: { x: 33, y: 15, w: 28, beanie: { y: 15.5, w: 38, height: 20 }, hat: { y: 17, w: 46, height: 21 } }, eyes: [[24, 32], [42, 32]], lens: 5.5 },
  },
  seahorse: {
    v1: { sweat: [39.5, 25.5], head: { x: 32, y: 12, w: 18, capY: 7.5 }, eyes: [[32, 22]], lens: 6.5 },
    v2: { sweat: [26, 13.5], hand: [42, 55], micTilt: 66, umbrella: [46, 62], head: { chefBand: 14, x: 33, y: 12, w: 23, capY: 9.5 }, eyes: [[25, 24], [41, 24]], lens: 5.5 },
  },
  starfish: {
    v1: { mouth: [33, 46.3, 4], head: { x: 33, y: 18, w: 18, capY: 18 }, eyes: [[29, 42], [37, 42]], lens: 3.5 },
    v2: { mouth: [33, 53.5, 6], sweat: [28, 33.5], hand: [54, 71], knitting: [54, 69], micTilt: 46, umbrella: [52, 60], head: { x: 33, y: 16, w: 28, beanie: { y: 28, w: 30, height: 20 }, hat: { y: 30, w: 30, height: 18 } }, eyes: [[25.5, 44], [40.5, 44]], lens: 5.5 },
  },
  octopus: {
    v1: { mouth: [32, 62, 5], head: { x: 33, y: 26, w: 26 }, eyes: [[24, 51], [40, 51]], lens: 6.5 },
    v2: { mouth: [33, 48.5, 6], hand: [53, 66], micTilt: 55, umbrella: [52, 60], head: { chefBand: 21, x: 33, y: 13.5, w: 28, beanie: { y: 18, w: 38, height: 21 }, hat: { y: 20, w: 46, height: 22 } }, eyes: [[23.5, 37], [42.5, 37]], lens: 5.5 },
  },
  kangaroo: {
    v2: { mouth: [33, 41.5, 6], sweat: [29.5, 19.5], hand: [33, 63], umbrellaShift: -5, head: { x: 33, y: 14, w: 18, capY: 11, beanie: { y: 11.5, w: 31, height: 18 }, hat: { y: 13, w: 33, height: 17 } }, eyes: [[25.5, 25.5], [40.5, 25.5]], lens: 5.5 },
  },
  koala: {
    v2: { mouth: [33, 38.6, 6], sweat: [27.5, 18.5], hand: [33, 63], head: { chefBand: 14, x: 33, y: 13.5, w: 23.5, capY: 10.5 }, eyes: [[22.5, 25], [43.5, 25]], lens: 5.5 },
  },
  platypus: {
    v2: { mouth: [33, 43, 6], sweat: [32, 19.5], hand: [33, 63], head: { chefLift: -3, chefBand: 16.5, x: 33, y: 14, w: 22, capY: 10, beanie: { y: 9, w: 30, height: 17 }, hat: { y: 10.5, w: 34, height: 17 } }, eyes: [[25, 24.5], [41, 24.5]], lens: 5.5 },
  },
  wombat: {
    v2: { mouth: [33, 41.9, 6], sweat: [30, 25], hand: [33, 63], head: { chefLift: -3, x: 33, y: 15, w: 27.5, capY: 12, beanie: { y: 11, w: 40, height: 18 }, hat: { y: 13.2, w: 48, height: 19 } }, eyes: [[22, 26.5], [44, 26.5]], lens: 5.5 },
  },
  pig: {
    v2: { mouth: [33, 41.3, 6], sweat: [27.5, 18], hand: [33, 71], knitting: [33, 69], head: { chefBand: 14, x: 33, y: 13, w: 22, capY: 9.5 }, eyes: [[22.5, 24], [43.5, 24]], lens: 5.5 },
  },
  cow: {
    v2: { mouth: [33, 41.1, 6], sweat: [30, 19], hand: [33, 71], knitting: [33, 69], head: { chefBand: 14, x: 33, y: 13.5, w: 21, capY: 10 }, eyes: [[22.5, 24.5], [43.5, 24.5]], lens: 5.5 },
  },
  chicken: {
    v2: { sweat: [29, 16], hand: [52, 60], micTilt: 50, head: { chefBand: 13, x: 33, y: 15.5, w: 19.5, capY: 12 }, eyes: [[24.5, 26.5], [41.5, 26.5]], lens: 5.5 },
  },
  sheep: {
    v2: { mouth: [33, 41.1, 6], sweat: [25.5, 18], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 17, w: 17, capY: 13.5, beanie: { y: 13.5, w: 27, height: 20 }, hat: { y: 16.5, w: 33, height: 20 } }, eyes: [[26.5, 28], [39.5, 28]], lens: 5 },
  },
  unicorn: {
    v2: { mouth: [33, 49, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 17, w: 21, beanie: { y: 16.5, w: 35, height: 20 }, hat: { y: 17.5, w: 43, height: 20 } }, eyes: [[25, 31.5], [41, 31.5]], lens: 5.5 },
  },
  phoenix: {
    v2: { hand: [52, 60], micTilt: 50, head: { x: 33, y: 16, w: 19.5, capY: 14.5, beanie: { y: 14.5, w: 33, height: 19 }, hat: { y: 15.5, w: 40, height: 19 } }, eyes: [[25.5, 29], [40.5, 29]], lens: 5.5 },
  },
  mermaid: {
    v2: { mouth: [33, 40, 6], hand: [46, 62], umbrellaShift: -5, head: { x: 33, y: 15, w: 19, beanie: { y: 17, w: 34, height: 20 }, hat: { y: 18, w: 42, height: 20 } }, eyes: [[26.5, 31.5], [39.5, 31.5]], lens: 5 },
  },
  boy: {
    v2: { mouth: [33, 44, 5.4], hand: [44, 66], head: { x: 33, y: 22, w: 17, beanie: { y: 23, w: 28, height: 22 }, hat: { y: 24.5, w: 32, height: 22 } }, eyes: [[27, 36.5], [39, 36.5]], lens: 4.5 },
  },
  girl: {
    v2: { mouth: [33, 44, 5.4], sweat: [26.2, 26.4], hand: [44, 66], head: { x: 33, y: 19.5, w: 26, hat: { y: 24.5, w: 32, height: 22 } }, eyes: [[27.2, 36.4], [38.8, 36.4]], lens: 5 },
  },
  man: {
    v2: { mouth: [33, 40, 6], hand: [44, 66], head: { x: 33, y: 15, w: 19, beanie: { y: 18, w: 31, height: 23 }, hat: { y: 19.5, w: 36, height: 23 } }, eyes: [[26.5, 31.5], [39.5, 31.5]], lens: 5 },
  },
  woman: {
    v2: { mouth: [33, 40, 6], hand: [44, 66], head: { x: 33, y: 15, w: 19, beanie: { y: 18, w: 31, height: 23 }, hat: { y: 19.5, w: 36, height: 23 }, chefBand: 17.5 }, eyes: [[26.5, 31.5], [39.5, 31.5]], lens: 5 },
  },
  grandfather: {
    v2: { mouth: [33, 40.4, 6], sweat: [26, 22], hand: [22, 66], head: { x: 33, y: 15, w: 19, beanie: { y: 18, w: 31, height: 23 }, hat: { y: 19.5, w: 36, height: 23 }, chefBand: 17.5 }, eyes: [[26.5, 31.5], [39.5, 31.5]], lens: 5 },
  },
  grandmother: {
    v2: { mouth: [33, 40, 6], hand: [44, 66], head: { x: 33, y: 15, w: 19, beanie: { y: 18, w: 31, height: 23 }, hat: { y: 19.5, w: 36, height: 23 } }, eyes: [[26.5, 31.5], [39.5, 31.5]], lens: 5 },
  },
  giraffe: {
    v2: { mouth: [33, 33.4, 4.7], sweat: [29, 11], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 9.5, w: 16, capY: 5.5, beanie: { y: 6, w: 25, height: 14 }, hat: { y: 7.5, w: 32, height: 15 } }, eyes: [[27, 20], [39, 20]], lens: 4.5 },
  },
  zebra: {
    v2: { mouth: [33, 49, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 16, w: 21, beanie: { y: 17, w: 34, height: 21 }, hat: { y: 18.5, w: 42, height: 22 } }, eyes: [[25, 32], [41, 32]], lens: 5.5 },
  },
  monkey: {
    v2: { mouth: [33, 41.5, 6], sweat: [26, 20], hand: [33, 71], knitting: [33, 69], umbrellaShift: -5, head: { x: 33, y: 17, w: 22, capY: 15, beanie: { y: 15, w: 34, height: 20 }, hat: { y: 15.3, w: 41, height: 21 } }, eyes: [[26, 29.5], [40, 29.5]], lens: 5.5 },
  },
  bee: {
    v2: { mouth: [33, 39.5, 6], sweat: [25.5, 19.5], hand: [52, 62], head: { x: 33, y: 15, w: 23, beanie: { y: 14, w: 31, height: 19 }, hat: { y: 17.5, w: 37, height: 19 } }, eyes: [[25.5, 30], [40.5, 30]], lens: 5.5 },
  },
  ladybug: {
    v2: { mouth: [33, 39.5, 6], hand: [52, 63], head: { x: 33, y: 18, w: 17, capY: 15, beanie: { y: 14, w: 32, height: 19 }, hat: { y: 17.5, w: 38, height: 20 }, chefBand: 17.5 }, eyes: [[26.5, 29.5], [39.5, 29.5]], lens: 5 },
  },
  butterfly: {
    v2: { mouth: [33, 39, 6], sweat: [26.5, 20.5], hand: [46, 62], knitting: [46, 59], umbrellaShift: -7, head: { x: 33, y: 15.5, w: 19, beanie: { y: 15.5, w: 29, height: 19 }, hat: { y: 15.5, w: 36, height: 20 } }, eyes: [[26.5, 30.5], [39.5, 30.5]], lens: 5 },
  },
  snail: {
    v2: { mouth: [21, 40.5, 6], sweat: [13.5, 21], hand: [33.5, 66], head: { x: 21, y: 18.5, w: 21, capY: 16.5, beanie: { y: 16, w: 30, height: 19 }, hat: { y: 18, w: 37, height: 20 } }, eyes: [[14.5, 31], [27.5, 31]], lens: 5 },
  },
  horse: {
    v2: { mouth: [33, 49, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 15, w: 21, beanie: { y: 14.5, w: 30, height: 20 }, hat: { y: 17.5, w: 38, height: 21 } }, eyes: [[25, 31], [41, 31]], lens: 5.5 },
  },
  goat: {
    v2: { mouth: [33, 42.5, 6], sweat: [24, 19.5], hand: [33, 71], knitting: [33, 69], head: { chefLift: 3, x: 33, y: 17, w: 18.5, capY: 15.5 }, eyes: [[26, 30], [40, 30]], lens: 5.5 },
  },
  duck: {
    v2: { sweat: [29, 16.5], hand: [52, 60], micTilt: 50, head: { x: 33, y: 14, w: 21.5, capY: 12.5, beanie: { y: 11.5, w: 31, height: 19 }, hat: { y: 13, w: 38, height: 21 } }, eyes: [[25.5, 27], [40.5, 27]], lens: 5.5 },
  },
  donkey: {
    v2: { mouth: [33, 46.5, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 16, w: 21, beanie: { y: 15.5, w: 31, height: 20 }, hat: { y: 17, w: 39, height: 21 } }, eyes: [[25, 31], [41, 31]], lens: 5.5 },
  },
  squirrel: {
    v2: { mouth: [33, 40.5, 6], hand: [33, 71], knitting: [33, 69], umbrellaShift: -5, head: { x: 33, y: 16, w: 22, capY: 14, beanie: { y: 14, w: 32, height: 20 }, hat: { y: 15.5, w: 40, height: 21 } }, eyes: [[25, 28.5], [41, 28.5]], lens: 5.5 },
  },
  deer: {
    v2: { mouth: [33, 41.5, 6], sweat: [25.5, 17.9], hand: [33, 71], knitting: [33, 69], head: { chefBand: 13, x: 33, y: 16, w: 22, beanie: { y: 13, w: 22, height: 17 } }, eyes: [[25, 28.5], [41, 28.5]], lens: 5.6 },
  },
  raccoon: {
    v2: { mouth: [33, 42, 6], hand: [33, 71], knitting: [33, 69], umbrellaShift: -5, head: { x: 33, y: 15, w: 22, beanie: { y: 13, w: 34, height: 20 }, hat: { y: 15, w: 35, height: 19 } }, eyes: [[24.5, 29.5], [41.5, 29.5]], lens: 5.5 },
  },
  wolf: {
    v2: { mouth: [33, 41.5, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 16, w: 28, capY: 14, beanie: { y: 14, w: 35, height: 20 }, hat: { y: 15.5, w: 43, height: 21 } }, eyes: [[25, 28.5], [41, 28.5]], lens: 5.5 },
  },
  bat: {
    v2: { mouth: [33, 39.5, 6], hand: [46, 62], head: { x: 33, y: 18, w: 21, capY: 16, beanie: { y: 16, w: 32, height: 20 }, hat: { y: 17.5, w: 40, height: 21 } }, eyes: [[26, 30.5], [40, 30.5]], lens: 5.5 },
  },
  walrus: {
    v2: { sweat: [32, 18.5], hand: [48, 66], knitting: [52, 68], head: { x: 33, y: 13, w: 23, capY: 9, beanie: { y: 9, w: 34, height: 17 }, hat: { y: 10, w: 42, height: 18 } }, eyes: [[25, 23.5], [41, 23.5]], lens: 5.5 },
  },
  reindeer: {
    v2: { mouth: [33, 43.5, 6], sweat: [29, 22], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 17, w: 19.5, capY: 14.5, beanie: { y: 15, w: 31, height: 19 }, hat: { y: 16.5, w: 39, height: 20 } }, eyes: [[25, 29], [41, 29]], lens: 5.5 },
  },
  'arctic-fox': {
    v2: { mouth: [33, 41, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 17, w: 28, capY: 14.5, beanie: { y: 15, w: 34, height: 19 }, hat: { y: 16.5, w: 42, height: 20 } }, eyes: [[25, 29], [41, 29]], lens: 5.5 },
  },
  orangutan: {
    v2: { mouth: [33, 41.5, 6], sweat: [24.5, 21], hand: [52, 71], knitting: [52, 71], micTilt: 34, umbrella: [52, 66], head: { x: 33, y: 16, w: 24, beanie: { y: 16.5, w: 38, height: 22 }, hat: { y: 16.8, w: 45, height: 22 } }, eyes: [[26, 31], [40, 31]], lens: 5.5 },
  },
  peacock: {
    v2: { hand: [46, 62], umbrellaShift: -5, head: { x: 33, y: 18, w: 18, capY: 15.5, beanie: { y: 15, w: 27, height: 19 }, hat: { y: 16, w: 32, height: 19 } }, eyes: [[27, 30], [39, 30]], lens: 4.5 },
  },
  'snow-leopard': {
    v2: { mouth: [33, 41.5, 6], hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 15, w: 24.5, capY: 14, beanie: { y: 15, w: 38, height: 21 }, hat: { y: 16, w: 44, height: 22 } }, eyes: [[25, 28.5], [41, 28.5]], lens: 5.5 },
  },
  mouse: {
    v2: { mouth: [33, 41.5, 6], hand: [33, 66], umbrella: [33, 71], umbrellaShift: -5, head: { chefBand: 14, chefPuff: 17, x: 33, y: 18, w: 21, capY: 15 }, eyes: [[25.5, 29.5], [40.5, 29.5]], lens: 5.5 },
  },
  'guinea-pig': {
    v2: { mouth: [33, 42, 6], sweat: [31, 19], hand: [33, 71], knitting: [33, 69], head: { chefBand: 14, x: 33, y: 17, w: 24.5, capY: 15 }, eyes: [[24.5, 29.5], [41.5, 29.5]], lens: 5.5 },
  },
  budgie: {
    v2: { sweat: [27, 19], hand: [46, 62], head: { chefLift: 3, x: 33, y: 12.5, w: 22, beanie: { y: 15, w: 30, height: 21 }, hat: { y: 16, w: 37, height: 22 } }, eyes: [[25, 28], [41, 28]], lens: 5.5 },
  },
  crocodile: {
    v2: { sweat: [32, 22], hand: [42, 71], knitting: [42, 69], umbrella: [33, 71], head: { chefBand: 18, x: 33, y: 12, w: 27.5, capY: 8.5 }, eyes: [[24, 23], [42, 23]], lens: 5.5 },
  },
  flamingo: {
    v2: { sweat: [29.5, 12], hand: [48, 60], umbrella: [48, 66], umbrellaShift: -5, head: { chefBand: 13.5, x: 30, y: 6.5, w: 18, capY: 3.5 }, eyes: [[23.5, 18], [36.5, 18]], lens: 5 },
  },
  yeti: {
    v2: { mouth: [33, 40, 6], hand: [52, 66], knitting: [52, 70], head: { x: 33, y: 13, w: 22, beanie: { y: 13.5, w: 36, height: 20 }, hat: { y: 15, w: 43, height: 20 } }, eyes: [[26, 28.5], [40, 28.5]], lens: 5.5 },
  },
  griffin: {
    v2: { hand: [33, 71], knitting: [33, 69], head: { x: 33, y: 14.5, w: 24, beanie: { y: 13, w: 36, height: 19 }, hat: { y: 14, w: 43, height: 19 } }, eyes: [[25, 27], [41, 27]], lens: 5.6 },
  },
  fairy: {
    v2: { mouth: [33, 39, 6], hand: [22, 66], umbrellaShift: 5, head: { x: 33, y: 15.5, w: 18, beanie: { y: 16.5, w: 33, height: 20 }, hat: { y: 17.5, w: 41, height: 20 } }, eyes: [[26.5, 31], [39.5, 31]], lens: 5 },
  },
  santa: {
    v2: { mouth: [33, 47, 6], hand: [53, 66], micTilt: 44, knitting: [52, 69], head: { x: 33, y: 21, w: 30, capY: 18, bow: [41, 22] }, eyes: [[26.5, 33], [39.5, 33]], lens: 5 },
  },
  snowman: {
    v2: { mouth: [33, 38, 6], hand: [55, 46], umbrella: [55, 50], micTilt: 90, umbrellaShift: -6, knitting: [53, 51], head: { x: 33, y: 17, w: 25, capY: 13, bow: [40, 18] }, eyes: [[27, 26], [39, 26]], lens: 4.6 },
  },
  gingerbread: {
    v2: { mouth: [33, 35, 6], hand: [56, 55], micTilt: 48, umbrellaShift: -4, knitting: [55, 55], head: { x: 33, y: 11, w: 30, capY: 10, hat: { y: 10, w: 38, height: 15 }, chefBand: 17, chefPuff: 20 }, eyes: [[26, 27], [40, 27]], lens: 5.2 },
  },
  elf: {
    v2: { mouth: [33, 42.5, 6], hand: [53, 66], micTilt: 44, knitting: [52, 68], head: { x: 33, y: 21, w: 29, capY: 18 }, eyes: [[26.5, 35], [39.5, 35]], lens: 5 },
  },
  angel: {
    v2: { mouth: [33, 40.5, 6], hand: [33, 63], umbrella: [33, 61], umbrellaShift: -5, knitting: [33, 68], head: { x: 33, y: 16, w: 30, capY: 15 }, eyes: [[26.5, 34], [39.5, 34]], lens: 5 },
  },
  'christmas-tree': {
    v2: { mouth: [33, 58, 6], hand: [55, 68], micTilt: 48, umbrellaShift: -5, knitting: [53, 71], head: { x: 33, y: 15, w: 18, capY: 12 }, eyes: [[26, 51], [40, 51]], lens: 5 },
  },
  'tin-robot': {
    v2: { mouth: [33, 39, 6], hand: [54, 69], knitting: [52, 69], micTilt: 48, umbrellaShift: -2, head: { x: 33, y: 20, w: 30, capY: 17, bow: [46, 21], beanie: { y: 17, w: 39, height: 20 }, hat: { y: 17, w: 40, height: 17 }, chefPuff: 22 }, eyes: [[26, 32], [40, 32]], lens: 5 },
  },
  'orb-robot': {
    v2: { mouth: [33, 39.5, 4], ink: '#5eead4', hand: [52, 68], knitting: [52, 68], micTilt: 48, umbrellaShift: -5, head: { x: 33, y: 18, w: 30, capY: 16, beanie: { y: 16, w: 40, height: 21 }, hat: { y: 16, w: 42, height: 18 }, chefPuff: 22 }, eyes: [[26.5, 33], [39.5, 33]], lens: 5 },
  },
  'screen-robot': {
    v2: { mouth: [33, 37, 6], hand: [53, 67], knitting: [52, 68], micTilt: 48, umbrellaShift: -2, head: { x: 33, y: 17, w: 34, capY: 15, bow: [49, 18], beanie: { y: 15, w: 47, height: 20 }, hat: { y: 15, w: 48, height: 17 }, chefPuff: 24 }, eyes: [[26, 31], [40, 31]], lens: 5 },
  },
  'robo-dog': {
    v2: { mouth: [33, 46.5, 5], hand: [33, 71], knitting: [33, 71], umbrellaShift: -1, head: { x: 33, y: 23, w: 28, capY: 20, bow: [46, 24], beanie: { y: 20, w: 39, height: 20 }, hat: { y: 20, w: 40, height: 17 }, chefPuff: 22 }, eyes: [[25.5, 34], [40.5, 34]], lens: 5 },
  },
  'track-robot': {
    v2: { mouth: [33, 42, 6], hand: [54, 69], knitting: [52, 69], micTilt: 48, umbrella: [54, 66], umbrellaShift: -2, head: { x: 33, y: 21, w: 30, capY: 18, beanie: { y: 17, w: 40, height: 21 }, hat: { y: 17, w: 42, height: 18 }, chefPuff: 22 }, eyes: [[26, 35], [40, 35]], lens: 5 },
  },
  'scout-robot': {
    v2: { hand: [51, 64], knitting: [51, 65], micTilt: 48, umbrellaShift: -5, head: { x: 33, y: 18, w: 34, capY: 15, bow: [48, 19], beanie: { y: 14, w: 47, height: 20 }, hat: { y: 14, w: 48, height: 17 }, chefPuff: 24, chefLift: 2 }, eyes: [[20, 31], [46, 31]], lens: 5.5 },
  },
};
