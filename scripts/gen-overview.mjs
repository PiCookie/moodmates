// Schreibt die Übersichtsbilder in docs/ (eins je Zeichnungsversion). Aufruf: pnpm build && pnpm gen:overview
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OVERVIEW_FILES, renderOverview } from './overview.mjs';

const docs = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
mkdirSync(docs, { recursive: true });
for (const [design, file] of Object.entries(OVERVIEW_FILES)) {
  const out = resolve(docs, file);
  writeFileSync(out, renderOverview(design));
  console.log(`geschrieben: ${out}`);
}
