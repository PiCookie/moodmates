import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { OVERVIEW_FILES, renderOverview } from '../scripts/overview.mjs';

const root = resolve(__dirname, '..');

// Je Zeichnungsversion in DESIGNS (daraus wird OVERVIEW_FILES abgeleitet) gibt es ein Übersichtsbild in docs/ (v1: moodmates.svg, sonst
// moodmates-<version>.svg). Es muss zum gebauten Paket passen und in der README eingebunden sein.
// Kommt eine Tierart oder Version dazu oder ändert sich eine Zeichnung: `pnpm build && pnpm gen:overview`.
const designs = Object.entries(OVERVIEW_FILES) as [string, string][];

describe.each(designs)('Übersichtsbild %s', (design, file) => {
  it(`hat einen Dateinamen (${file})`, () => {
    expect(file, `Keine Datei für ${design} in OVERVIEW_FILES`).toBeTruthy();
  });

  it(`docs/${file} stimmt mit dem aktuellen Paket überein`, () => {
    const committed = readFileSync(resolve(root, 'docs', file), 'utf8');
    expect(
      renderOverview(design) === committed,
      `docs/${file} ist veraltet. Neu erzeugen mit: pnpm build && pnpm gen:overview`,
    ).toBe(true);
  });

  it(`README bindet docs/${file} ein`, () => {
    const readme = readFileSync(resolve(root, 'README.md'), 'utf8');
    expect(
      readme.includes(`/docs/${file})`),
      `README.md zeigt das Bild für ${design} nicht. Bild mit ![...](https://raw.githubusercontent.com/PiCookie/moodmates/master/docs/${file}) ergänzen.`,
    ).toBe(true);
  });
});
