// main.ts — hands in The Clockmaker's Missing Hour: copies game/ and
// screenshots/ to the output directory and writes dossier.json with
// buildDossier from vendor/makefun-game.ts. Node standard library only.
// Never deletes the output directory.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
console.log('copied ' + readdirSync(join(out, 'game')).length + ' game entries and ' +
  readdirSync(join(out, 'screenshots')).length + ' screenshots');

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('wrote dossier.json (' + dossier.length + ' bytes) to ' + out);
