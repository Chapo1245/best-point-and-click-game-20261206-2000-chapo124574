// main.ts — hands the game in: copies game/ and screenshots/ to the output
// directory and writes dossier.json with buildDossier from the kit's
// vendor/makefun-game.ts. Node 22 standard library only; no network, no
// install step. It never deletes the output directory.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// The sealed scorer's caps, from the competition's gate.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function main(): void {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

  mkdirSync(outDir, { recursive: true });
  for (const name of ['game', 'screenshots']) {
    const src = join(repoRoot, name);
    if (!existsSync(src)) throw new Error('main.ts: missing ' + name + '/ in the repository');
    cpSync(src, join(outDir, name), { recursive: true });
  }

  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

main();
