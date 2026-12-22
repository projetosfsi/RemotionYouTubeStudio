#!/usr/bin/env node
/** Gera as capas de um vídeo: npm run thumbs -- <slug>
 *  Lê videos/<slug>/06-capas/variants.json, renderiza JPG 1920x1080 (<2 MB) em out/thumbs/<slug>/ e cria contato.jpg
 *  (tamanho médio + miniaturas de 168x94 para testar legibilidade). */
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const run = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) { console.error("Uso: npm run thumbs -- <slug>"); process.exit(1); }
const vfile = path.join(ROOT, "videos", slug, "06-capas", "variants.json");
if (!fs.existsSync(vfile)) { console.error("Não achei", vfile); process.exit(1); }
const variants = JSON.parse(fs.readFileSync(vfile, "utf8"));
const outDir = path.join(ROOT, "out", "thumbs", slug);
fs.mkdirSync(outDir, { recursive: true });

console.error("[thumbs] empacotando…");
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src", "index.ts"), publicDir: path.join(ROOT, "public") });
const chromiumOptions = { gl: "angle" }; // necessário para capas com 3D
const files = [];
for (const v of variants) {
  const { id, comp = "Thumb", ...inputProps } = v; // comp: composição da capa (cada canal pode ter a sua)
  const composition = await selectComposition({ serveUrl, id: comp, inputProps, chromiumOptions });
  const output = path.join(outDir, `${id}.jpg`);
  let q = 90;
  for (;;) {
    await renderStill({ composition, serveUrl, output, imageFormat: "jpeg", jpegQuality: q, inputProps, chromiumOptions, overwrite: true });
    const kb = fs.statSync(output).size / 1024;
    if (kb < 1900 || q <= 60) { console.error(`[thumbs] ${id}: ${Math.round(kb)} KB (q${q})`); break; }
    q -= 8;
  }
  files.push(output);
}
// folha de contato: linha grande (640x360) + linha miniatura (168x94)
const n = files.length;
const inputs = files.flatMap((f) => ["-i", f]);
const big = files.map((_, i) => `[${i}:v]scale=640:360[b${i}]`).join(";");
const small = files.map((_, i) => `[${i}:v]scale=168:94[s${i}]`).join(";");
const filter = `${big};${small};${files.map((_, i) => `[b${i}]`).join("")}hstack=inputs=${n}[big];${files.map((_, i) => `[s${i}]`).join("")}hstack=inputs=${n}[sm];[sm]pad=640*${n}:130:0:18:color=white[smp];[big][smp]vstack=inputs=2[out]`;
await run("ffmpeg", ["-y", ...inputs, "-filter_complex", filter, "-map", "[out]", "-frames:v", "1", "-q:v", "3", path.join(outDir, "contato.jpg")], { windowsHide: true });
console.error("[thumbs] pronto:", outDir);
