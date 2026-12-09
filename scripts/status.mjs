#!/usr/bin/env node
/** npm run status — canais conhecidos + andamento de cada vídeo + fotos + pré-requisitos e ferramentas. */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const has = (p) => fs.existsSync(path.join(ROOT, p));
const label = (ok, missing = "NÃO instalado") => (ok ? "ok" : missing);
const cmdOut = (cmd, args = ["--version"]) => {
  try {
    return execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], windowsHide: true, timeout: 4000 }).trim();
  } catch {
    return null;
  }
};

const front = (txt) => {
  const m = txt.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const o = {};
  (m?.[1] || "").split(/\r?\n/).forEach((l) => {
    const k = l.match(/^(\w+):\s*(.*?)\s*(#.*)?$/);
    if (k) o[k[1]] = k[2].replace(/^"|"$/g, "");
  });
  return o;
};

console.log("CANAIS (channels/*.md)");
const chDir = path.join(ROOT, "channels");
const chans = fs.existsSync(chDir) ? fs.readdirSync(chDir).filter((f) => f.endsWith(".md") && !/^(README|_)/.test(f)) : [];
if (!chans.length) console.log("  (nenhum — copie channels/_template.md)");
for (const f of chans) {
  const d = front(fs.readFileSync(path.join(chDir, f), "utf8"));
  console.log(`  - ${d.slug || f.replace(".md", "")} | ${d.nome || "?"} | ${d.handle || "?"} | status: ${d.status || "?"}`);
}

console.log("\nVÍDEOS (videos/<slug>/)");
const vDir = path.join(ROOT, "videos");
const stages = [
  ["00-ideia.md", "ideia"],
  ["01-pesquisa.md", "pesquisa"],
  ["02-fatos.md", "fatos"],
  ["03-embalagem.md", "embalagem"],
  ["04-roteiro.md", "roteiro"],
  ["06-capas", "capas"],
  ["05-publicacao.md", "publicação"],
  ["07-pos.md", "pós"],
];
const vids = fs.existsSync(vDir) ? fs.readdirSync(vDir).filter((f) => !f.startsWith("_") && fs.statSync(path.join(vDir, f)).isDirectory()) : [];
if (!vids.length) console.log("  (nenhum)");
for (const v of vids) {
  const idea = path.join(vDir, v, "00-ideia.md");
  const canal = fs.existsSync(idea) ? (fs.readFileSync(idea, "utf8").match(/canal:\s*(\S+)/)?.[1] ?? "?") : "?";
  const done = stages.filter(([f]) => fs.existsSync(path.join(vDir, v, f))).map(([, n]) => n);
  console.log(`  - ${v} | canal: ${canal} | feito: ${done.join(", ") || "nada"}`);
}

console.log("\nFOTOS DE PESSOAS (public/thumbnails/fotos/<pessoa>/ — índice em public/thumbnails/INDEX.md)");
try {
  const { DatabaseSync } = await import("node:sqlite");
  const adb = path.join(ROOT, "research", "assets.db");
  if (fs.existsSync(adb)) {
    const db = new DatabaseSync(adb);
    const rs = db.prepare("SELECT pessoa, COUNT(*) n, SUM(status='pendente') p, SUM(recorte IS NOT NULL) r FROM fotos GROUP BY pessoa ORDER BY pessoa").all();
    if (!rs.length) console.log("  (nenhuma indexada — rode: npm run fotos -- scan)");
    rs.forEach((r) => console.log("  - " + r.pessoa + ": " + r.n + " fotos | recortes: " + r.r + " | pendentes de descrição: " + (r.p ?? 0)));
  } else console.log("  (sem índice local — adicione fotos em public/thumbnails/fotos/<pessoa>/ e rode: npm run fotos -- scan)");
  const disk = path.join(ROOT, "public", "thumbnails", "fotos");
  if (fs.existsSync(disk)) {
    const n = fs.readdirSync(disk, { recursive: true }).filter((f) => /\.(jpe?g|png|webp)$/i.test(String(f))).length;
    console.log("  fotos no disco: " + n + " (se maior que o total indexado, rode: npm run fotos -- scan)");
  }
} catch (e) {
  console.log("  (não consegui ler o índice: " + e.message + ")");
}

const nodeVer = process.version;
const [maj, min] = nodeVer.replace(/^v/, "").split(".").map(Number);
const nodeOk = maj > 22 || (maj === 22 && min >= 13);
const py312 = cmdOut("py", ["-3.12", "--version"]) || cmdOut("python3.12", ["--version"]);
const pyAny = !py312 ? cmdOut("python", ["--version"]) : null;
const ffmpegOk = !!cmdOut("ffmpeg", ["-version"]);
const remotionPkg = path.join(ROOT, "node_modules", "remotion", "package.json");
const remotionVer = fs.existsSync(remotionPkg) ? JSON.parse(fs.readFileSync(remotionPkg, "utf8")).version : null;
const ytdlpOk = has(".venv-tools/Scripts/yt-dlp.exe") || has(".venv-tools/bin/yt-dlp");
const rembgOk = has(".venv-matte/Scripts/rembg.exe") || has(".venv-matte/bin/rembg");
const claudeLinkOk = has(".claude/skills/yt-thumbnail/SKILL.md");

console.log("\nDEPENDÊNCIAS E FERRAMENTAS");
console.log(`  Node.js: ${nodeOk ? `ok (${nodeVer})` : `DESATUALIZADO (${nodeVer} — precisa >= 22.13 para Remotion + SQLite)`} | Python 3.12: ${py312 ? `ok (${py312})` : pyAny ? `outra versão (${pyAny} — recomendado 3.12)` : "NÃO encontrado"} | FFmpeg: ${label(ffmpegOk, "NÃO encontrado no PATH")}`);
console.log(`  Remotion (node_modules): ${remotionVer ? `ok (v${remotionVer})` : "NÃO instalado — rode: npm install"}`);
console.log(`  yt-dlp (.venv-tools): ${label(ytdlpOk)} | remoção de fundo (.venv-matte): ${label(rembgOk)} | banco de pesquisa: ${label(has("research/youtube.db"), "será criado na 1ª pesquisa")}`);
console.log(`  skills (.agents/skills): ${label(has(".agents/skills/yt-thumbnail/SKILL.md"))} | link Claude Code (.claude/skills): ${label(claudeLinkOk, "ausente (rode /start se usar Claude Code)")}`);
console.log(`  guia mestre de discovery:  ${label(has(".agents/skills/yt-discover/guia-mestre-discovery.md"))} -> .agents/skills/yt-discover/guia-mestre-discovery.md`);
console.log(`  guia mestre de thumbnails: ${label(has(".agents/skills/yt-thumbnail/guia-mestre-thumbnails.md"))} -> .agents/skills/yt-thumbnail/guia-mestre-thumbnails.md`);
console.log(`  guia mestre de roteiros:   ${label(has(".agents/skills/yt-script/guia-mestre-roteiros.md"))} -> .agents/skills/yt-script/guia-mestre-roteiros.md`);
console.log(`  guia mestre de títulos:    ${label(has(".agents/skills/yt-publish/guia-mestre-titulos-embalagem.md"))} -> .agents/skills/yt-publish/guia-mestre-titulos-embalagem.md`);
