/* America by the Numbers — hand-in program (Node 22, standard library only).
 *
 * The site itself is plain static files in app/ (HTML, CSS and JavaScript,
 * no build step, nothing loaded over the network). This program copies app/
 * and screenshots/ from beside this file into the output directory and writes
 * output/dossier.json with the vendored make.fun library, which is the summary
 * the judge reads. Keep vendor/makefun-frontend.ts unchanged: the scorer
 * rebuilds the dossier with its own copy and the two must match byte for byte.
 *
 * Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
 *   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
 */

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/* Start from a clean output directory so a stale file from an earlier run
 * can never leak into the hand-in. */
for (const stale of ['app', 'screenshots', 'dossier.json']) {
  const p = join(outDir, stale);
  if (existsSync(p)) rmSync(p, { recursive: true, force: true });
}

function countEntries(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    total += 1;
    if (statSync(p).isDirectory()) total += countEntries(p);
  }
  return total;
}

function handIn(sourceDir, targetDir) {
  mkdirSync(targetDir, { recursive: true });
  cpSync(sourceDir, targetDir, { recursive: true });
  return countEntries(sourceDir);
}

const appEntries = handIn(join(repoRoot, 'app'), join(outDir, 'app'));
let shotEntries = 0;
const shotsDir = join(repoRoot, 'screenshots');
if (existsSync(shotsDir)) {
  shotEntries = handIn(shotsDir, join(outDir, 'screenshots'));
}

/* The scorer's own caps: only text_max_bytes shapes the bytes; the others
 * refuse an entry the scorer would refuse (more than 4 screenshots or one
 * over 256 KiB; more than 993 files and directories in app/ or 16 MiB of
 * app files, which count beside /output's own 1000-entry cap). */
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(
  `handed in ${appEntries} app entries and ${shotEntries} screenshots; ` +
  `dossier.json is ${dossier.length} bytes`,
);
