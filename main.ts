// Nusantara Data — entry program (Node 22, standard library only).
//
// The whole submission lives in this repository: app/ holds the site as plain
// static files (ES modules, CSS, no build step, no network fetches), and
// screenshots/ holds the renders its maker took of it running in a browser.
// Running this file hands the submission to the platform: it copies app/ and
// screenshots/ into /output (MAKEFUN_OUTPUT_DIR outside the grader) and writes
// dossier.json through the kit's vendored library, which the scorer rebuilds
// byte for byte. Leave vendor/makefun-frontend.ts untouched.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// Mirror the scorer's own caps here so a local run fails the same way the gate
// would: four screenshots at 256 KiB, app/ under 993 entries and 16 MiB, and
// the dossier text capped at 160 KiB.
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
