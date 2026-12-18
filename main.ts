// NEON WARRANT hand-in program: it stages the static game plus its
// screenshots into the output directory, then seals the judge dossier.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function clearContents(dir: string): void {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(name: string): void {
  cpSync(join(repoRoot, name), join(outputDir, name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
clearContents(outputDir);
copyTree("game");
copyTree("screenshots");
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outputDir, "dossier.json"), dossier, { mode: 0o644 });
console.log(`NEON WARRANT: dossier.json sealed at ${dossier.length} bytes, warrant served.`);
