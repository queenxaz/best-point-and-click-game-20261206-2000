// main.ts — Lentera Terakhir entrypoint (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into /output (or
// $MAKEFUN_OUTPUT_DIR outside the grader) and writes /output/dossier.json
// with the vendored make.fun library, so the gate can check the entry.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function describeTree(root: string, rel: string): string[] {
  const problems: string[] = [];
  let entries = 0;
  let bytes = 0;
  const walk = (dir: string, prefix: string): void => {
    for (const name of readdirSync(dir, { withFileTypes: true })) {
      entries += 1;
      const p = join(dir, name.name);
      const shown = prefix ? `${prefix}/${name.name}` : name.name;
      if (name.isDirectory()) walk(p, shown);
      else if (name.isFile()) bytes += statSync(p).size;
      else problems.push(`${root}/${shown} is not a plain file or directory`);
    }
  };
  if (!existsSync(join(out, root))) problems.push(`${root}/ is missing in the output`);
  else walk(join(out, root), '');
  if (entries > 993) problems.push(`game/ holds ${entries} entries (max 993)`);
  if (bytes > 48 * 1024 * 1024) problems.push(`game/ totals ${bytes} bytes (max 48 MiB)`);
  return problems;
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`dossier written: ${join(out, 'dossier.json')}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    for (const p of describeTree('game', '')) console.error(`  ${p}`);
    const shots = existsSync(join(out, 'screenshots'))
      ? readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.'))
      : [];
    if (shots.length === 0) console.error('  screenshots/ holds no image');
    if (shots.length > 4) console.error(`  screenshots/ holds ${shots.length} files (max 4)`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
