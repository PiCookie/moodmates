// Erzeugt je Zeichnungsversion aus DESIGNS ein Übersichtsbild aller Tierarten (docs/moodmates.svg für v1,
// docs/moodmates-<version>.svg für alle weiteren) aus dem gebauten Paket. Eine neue Version in src/designs.ts
// bekommt damit automatisch ein Bild; in die README muss es von Hand (der Test in test-dist/overview.test.ts erinnert daran).
// Voraussetzung: `pnpm build`. Alles wird in EINEM Renderdurchgang erzeugt, damit die per useId
// vergebenen SVG-IDs (Frosch, Seepferdchen) im Bild eindeutig bleiben.
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ALL_PET_TYPES, COMING_SOON_PET_TYPES, DESIGNS, MESSAGES_EN, MoodmateSprite, PET_CATEGORIES, designsOf, petTypesIn,
} from '../dist/index.js';

const SIZE = 64;
const COLS = 10;
const CELL_W = 140;
const CELL_H = 136;
const PAD = 24;
const TITLE_H = 60;
const SECTION_GAP = 28;
const CATEGORY_H = 34;
// Eine Katze je Reihe: erst die Gesichter, dann das Wetter drumherum, dann die Färbungen.
const SHOWCASE = [
  ['Moods (the face)', [['neutral', {}], ['happy', { mood: 'happy' }], ['sad', { mood: 'sad' }], ['angry', { mood: 'angry' }], ['cold', { mood: 'cold' }], ['frozen', { mood: 'frozen' }]]],
  ['Weather', [['frozen', { weather: 'frozen' }], ['cold', { weather: 'cold' }], ['warm', { weather: 'warm' }], ['hot', { weather: 'hot' }], ['rain', { weather: 'rain' }], ['fog', { weather: 'fog' }], ['wind', { weather: 'wind' }], ['storm', { weather: 'storm' }]]],
  ['Tint', [['own colours', {}], ['blue', { tint: 'blue' }], ['yellow', { tint: 'yellow' }]]],
];

// Jedes Kleidungsstück einmal, damit das Bild zeigt, was man anziehen kann.
const OUTFITS = [
  ['beanie', { head: 'beanie' }],
  ['sun hat', { head: 'hat' }],
  ['chef hat', { head: 'chef-hat' }],
  ['crown', { head: 'crown' }],
  ['bow', { head: 'bow' }],
  ['sunglasses', { eyes: 'sunglasses' }],
  ['round glasses', { eyes: 'round-glasses' }],
  ['scarf', { neck: 'scarf' }],
];
// Was man in die Hand nehmen kann, ist erst ab v2 gezeichnet.
const HAND_ITEMS = [
  ['microphone', { hand: 'microphone' }],
  ['umbrella', { hand: 'umbrella' }],
  ['knitting', { hand: 'knitting' }],
];

const INK = '#3d2b1f';
const MUTED = '#7a6a5e';
const ACCENT = '#c2561f';
const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

// Breite und Höhe der Zeichnung kommen aus dem SVG selbst (breite Tiere sind breiter als hoch skaliert).
function spriteBox(type, design) {
  const svg = renderToStaticMarkup(h(MoodmateSprite, { type, mood: 'neutral', size: SIZE, design }));
  const m = /<svg width="(\d+)" height="(\d+)"/.exec(svg);
  if (!m) throw new Error(`Keine Größe für ${type} gefunden`);
  return { w: Number(m[1]), h: Number(m[2]) };
}

// Noch nicht fertige Arten: verschwommen, mit Hinweis darunter (siehe COMING_SOON_PET_TYPES in src/pets.ts).
const BLUR_ID = 'mm-overview-blur';

function cell(x, y, type, label, design, look = {}) {
  const box = spriteBox(type, design);
  const comingSoon = COMING_SOON_PET_TYPES.includes(type);
  return h('g', { key: `${type}-${label}` },
    h('g', {
      transform: `translate(${x + (CELL_W - box.w) / 2} ${y})`,
      ...(comingSoon ? { filter: `url(#${BLUR_ID})`, opacity: 0.55 } : {}),
    }, h(MoodmateSprite, { type, mood: 'neutral', size: SIZE, design, ...look })),
    h('text', {
      x: x + CELL_W / 2, y: y + box.h + 18, textAnchor: 'middle',
      fontFamily: FONT, fontSize: 13, fill: MUTED,
    }, label),
    comingSoon && h('text', {
      x: x + CELL_W / 2, y: y + box.h + 34, textAnchor: 'middle',
      fontFamily: FONT, fontSize: 11, fontStyle: 'italic', fill: ACCENT,
    }, 'coming soon'));
}

// Ein Bild zeigt nur die Arten, die es in seiner Version schon gibt (ab der ersten Version aus designsOf).
const existsIn = (type, design) => DESIGNS.indexOf(designsOf(type)[0]) <= DESIGNS.indexOf(design);

// Arten, die für eine spätere Version keine eigene Zeichnung haben, zeigt die Bibliothek in ihrer letzten vorhandenen.
// Eine Fußnote im Bild nennt sie, je Ersatzversion eine Zeile (lange Zeilen werden umbrochen).
const FOOTNOTE_CHARS = 150;

function footnoteLines(design, shown) {
  const byFallback = new Map();
  for (const type of shown) {
    const available = designsOf(type);
    if (available.includes(design)) continue;
    const fallback = available[available.length - 1];
    byFallback.set(fallback, [...(byFallback.get(fallback) ?? []), type]);
  }
  const lines = [];
  for (const [fallback, types] of byFallback) {
    let line = `No separate ${design} drawing, shown as ${fallback}: `;
    types.forEach((type, i) => {
      const part = i < types.length - 1 ? `${type}, ` : type;
      if (line.length + part.length > FOOTNOTE_CHARS) { lines.push(line.trimEnd()); line = '  '; }
      line += part;
    });
    lines.push(line);
  }
  return lines;
}

export function renderOverview(design = 'v1') {
  const shown = ALL_PET_TYPES.filter((type) => existsIn(type, design));
  const footnote = footnoteLines(design, shown);
  const width = PAD * 2 + COLS * CELL_W;
  const gridTop = PAD + TITLE_H;

  // Eine Überschrift und ein Raster je Kategorie, in der Reihenfolge von PET_CATEGORIES.
  let y = gridTop;
  const grid = PET_CATEGORIES.flatMap((category) => {
    const types = petTypesIn(category).filter((type) => shown.includes(type));
    if (types.length === 0) return [];
    const top = y;
    y += CATEGORY_H + Math.ceil(types.length / COLS) * CELL_H;
    return [
      h('text', {
        key: `category-${category}`, x: PAD, y: top + 20, fontFamily: FONT, fontSize: 16, fontWeight: 600, fill: ACCENT,
      }, MESSAGES_EN.categoryNames[category]),
      ...types.map((type, i) =>
        cell(PAD + (i % COLS) * CELL_W, top + CATEGORY_H + Math.floor(i / COLS) * CELL_H, type, type, design)),
    ];
  });

  const outfits = design === 'v1' ? OUTFITS : [...OUTFITS, ...HAND_ITEMS];
  const rows = [...SHOWCASE, ['Dress them up', outfits.map(([label, outfit]) => [label, { outfit }])]];
  const rowHeight = 40 + CELL_H + SECTION_GAP;
  const showcaseTop = y + SECTION_GAP;
  const height = showcaseTop + rows.length * rowHeight - SECTION_GAP + PAD + (footnote.length ? 12 + footnote.length * 16 : 0);

  const showcase = rows.flatMap(([title, cells], row) => {
    const top = showcaseTop + row * rowHeight;
    const left = (width - cells.length * CELL_W) / 2;
    return [
      h('text', { key: title, x: width / 2, y: top + 14, textAnchor: 'middle', fontFamily: FONT, fontSize: 16, fontWeight: 600, fill: INK }, title),
      // Ein <g> je Reihe: in zwei Reihen heißen Zellen gleich
      h('g', { key: `row-${row}` }, cells.map(([label, look], i) => cell(left + i * CELL_W, top + 40, 'cat', label, design, look))),
    ];
  });

  const svg = h('svg', {
    xmlns: 'http://www.w3.org/2000/svg', width, height, viewBox: `0 0 ${width} ${height}`,
    role: 'img', 'aria-label': `All ${shown.length} moodmates species in ${design}`,
  },
    h('defs', null, h('filter', { id: BLUR_ID, x: '-20%', y: '-20%', width: '140%', height: '140%' },
      h('feGaussianBlur', { stdDeviation: 2.5 }))),
    h('rect', { width, height, rx: 16, fill: '#fbf8f2' }),
    h('text', { x: PAD, y: PAD + 26, fontFamily: FONT, fontSize: 24, fontWeight: 700, fill: INK },
      `moodmates ${design}: ${shown.length} species`),
    ...grid,
    ...showcase,
    ...footnote.map((line, i) => h('text', {
      key: `footnote-${i}`, x: PAD, y: height - PAD - (footnote.length - 1 - i) * 16 + 4,
      fontFamily: FONT, fontSize: 12, fontStyle: 'italic', fill: MUTED, xmlSpace: 'preserve',
    }, line)));

  return renderToStaticMarkup(svg) + '\n';
}

// Dateiname je Version in docs/, aus DESIGNS abgeleitet. v1 behält den alten Namen, damit die Bilder in schon veröffentlichten READMEs weiter laden.
export const OVERVIEW_FILES = Object.fromEntries(
  DESIGNS.map((design) => [design, design === 'v1' ? 'moodmates.svg' : `moodmates-${design}.svg`]),
);
