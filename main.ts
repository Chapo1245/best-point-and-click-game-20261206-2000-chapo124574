// main.ts — the entrypoint. One job: hand the game in.
//
// It copies game/ and screenshots/ from this repository into the output
// directory (MAKEFUN_OUTPUT_DIR, or /output in the grader) and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts.
//
// Node 22, standard library only. Deterministic: two runs write byte-identical
// files (entries are copied in sorted order; the dossier is canonical JSON).
// It never deletes the output directory.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTreeSorted(srcDir: string, dstDir: string): void {
  mkdirSync(dstDir, { recursive: true });
  const entries = readdirSync(srcDir).sort();
  for (const entry of entries) {
    const src = join(srcDir, entry);
    const dst = join(dstDir, entry);
    const st = statSync(src);
    if (st.isDirectory()) {
      copyTreeSorted(src, dst);
    } else if (st.isFile()) {
      cpSync(src, dst);
    }
    // anything else (symlink, socket, ...) is refused by the gate anyway,
    // so it is left out rather than copied.
  }
}

function countFiles(dir: string): number {
  let n = 0;
  for (const entry of readdirSync(dir).sort()) {
    const p = join(dir, entry);
    n += statSync(p).isDirectory() ? countFiles(p) : 1;
  }
  return n;
}

// Re-read what was written and confirm it is a well-formed dossier for this
// entry: the schema line must name this bounty format and the game tree must
// hold the files the gate counts. A mismatch fails loudly instead of handing
// in a broken output.
function verifyOutput(outDir: string): void {
  const dossier = JSON.parse(readFileSync(join(outDir, 'dossier.json'), 'utf8')) as {
    schema?: string;
  };
  if (dossier.schema !== 'makefun/dossier/v1') {
    throw new Error(`main.ts: dossier schema is ${String(dossier.schema)}, expected makefun/dossier/v1`);
  }
  const gameFiles = countFiles(join(outDir, 'game'));
  const shots = readdirSync(join(outDir, 'screenshots')).filter((f) => !f.startsWith('.'));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`main.ts: expected 3-4 screenshots, found ${shots.length}`);
  }
  console.log(`verified: ${gameFiles} game files, ${shots.length} screenshots, dossier schema ok`);
}

function main(): void {
  const gameSrc = join(REPO_ROOT, 'game');
  const shotsSrc = join(REPO_ROOT, 'screenshots');
  if (!existsSync(gameSrc)) throw new Error('main.ts: no game/ directory in the repository');
  if (!existsSync(shotsSrc)) throw new Error('main.ts: no screenshots/ directory in the repository');

  mkdirSync(OUT_DIR, { recursive: true });
  copyTreeSorted(gameSrc, join(OUT_DIR, 'game'));
  copyTreeSorted(shotsSrc, join(OUT_DIR, 'screenshots'));

  const dossier = buildDossier(OUT_DIR, CAPS);
  writeFileSync(join(OUT_DIR, 'dossier.json'), dossier);
  console.log(`wrote ${join(OUT_DIR, 'dossier.json')} (${dossier.length} bytes)`);
  verifyOutput(OUT_DIR);
}

main();
