"""Índice local das fotos de pessoas usadas nas capas (qualquer quantidade de pessoas).

Pastas:   public/thumbnails/fotos/<pessoa>/*.jpg      (entrada: você coloca aqui)
          public/thumbnails/recortes/<pessoa>/*.png   (saída: fundo transparente, gerado aqui)
Banco:    research/assets.db  (tabelas pessoas, fotos)  +  índice legível public/thumbnails/INDEX.md

Comandos (npm run fotos -- <comando>):
  scan                      registra fotos novas/alteradas, gera os recortes que faltam (BiRefNet) e atualiza o INDEX.md
  list [--pessoa x] [--pendentes] [--json]
  show <id>
  describe-lote <arq.json>  grava descrições: [{"id":1,"descricao":"...","enquadramento":"busto",...}, ...]
  pessoa <slug> [--nome "..."] [--notas "..."]
  sheet [--pendentes] [--pessoa x]   gera folhas de contato numeradas (8 fotos) em out/fotos-sheets/ para o agente OLHAR e descrever
  export                    regenera public/thumbnails/INDEX.md
Fotos "pendentes" ainda não foram descritas: o agente deve OLHAR a imagem e gravar a descrição (ver AGENTS.md).
"""
import argparse, hashlib, json, sqlite3, subprocess, sys, time
from pathlib import Path
from PIL import Image

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
FOTOS = PUB / "thumbnails" / "fotos"
REC = PUB / "thumbnails" / "recortes"
DB = ROOT / "research" / "assets.db"
INDEX = PUB / "thumbnails" / "INDEX.md"
EXT = {".jpg", ".jpeg", ".png", ".webp"}
CAMPOS = ["enquadramento", "pose", "expressao", "olhar", "lado", "roupa", "fundo_original", "iluminacao", "qualidade_recorte", "usos", "evitar"]

def conn():
    DB.parent.mkdir(parents=True, exist_ok=True)
    c = sqlite3.connect(DB); c.row_factory = sqlite3.Row
    c.executescript("""
    CREATE TABLE IF NOT EXISTS pessoas (slug TEXT PRIMARY KEY, nome TEXT, notas TEXT);
    CREATE TABLE IF NOT EXISTS fotos (
      id INTEGER PRIMARY KEY AUTOINCREMENT, pessoa TEXT NOT NULL, arquivo TEXT UNIQUE NOT NULL, sha1 TEXT, largura INTEGER, altura INTEGER,
      recorte TEXT, rec_larg INTEGER, rec_alt INTEGER, status TEXT DEFAULT 'pendente', descricao TEXT, meta TEXT, indexado_em TEXT, atualizado_em TEXT);
    """)
    return c

def sha1(p):
    h = hashlib.sha1()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""): h.update(b)
    return h.hexdigest()

def rec_path(arq):  # arq = "pessoa/arquivo.jpg"
    a = Path(arq); return REC / a.parent / (a.stem + ".png")

def cmd_scan(c, a):
    now = time.strftime("%Y-%m-%d %H:%M:%S")
    on_disk = {}
    for p in sorted(FOTOS.rglob("*")):
        if p.suffix.lower() in EXT and p.parent != FOTOS:
            on_disk[p.relative_to(FOTOS).as_posix()] = p
    novas = alteradas = 0
    for arq, p in on_disk.items():
        pessoa = Path(arq).parts[0]
        c.execute("INSERT OR IGNORE INTO pessoas(slug,nome) VALUES(?,?)", (pessoa, pessoa))
        h = sha1(p); im = Image.open(p); w, hh = im.size
        row = c.execute("SELECT * FROM fotos WHERE arquivo=?", (arq,)).fetchone()
        if not row:
            c.execute("INSERT INTO fotos(pessoa,arquivo,sha1,largura,altura,status,indexado_em,atualizado_em) VALUES(?,?,?,?,?,'pendente',?,?)", (pessoa, arq, h, w, hh, now, now)); novas += 1
        elif row["sha1"] != h:
            c.execute("UPDATE fotos SET sha1=?,largura=?,altura=?,status='pendente',descricao=NULL,meta=NULL,recorte=NULL,atualizado_em=? WHERE id=?", (h, w, hh, now, row["id"]))
            rp = rec_path(arq)
            if rp.exists(): rp.unlink()
            alteradas += 1
    for row in c.execute("SELECT id, arquivo FROM fotos").fetchall():   # arquivo removido do disco
        if row["arquivo"] not in on_disk:
            c.execute("DELETE FROM fotos WHERE id=?", (row["id"],)); print(f"[fotos] removida do índice (arquivo sumiu): {row['arquivo']}")
    c.commit()
    faltam = [on_disk[arq] for arq in on_disk if not rec_path(arq).exists()]
    print(f"[fotos] {len(on_disk)} fotos no disco | novas: {novas} | alteradas: {alteradas} | recortes a gerar: {len(faltam)}")
    if faltam and not a.sem_recorte:
        py = ROOT / ".venv-matte" / "Scripts" / "python.exe"
        if not py.exists():
            print("[fotos] ERRO: .venv-matte não instalado (veja AGENTS.md). Índice feito sem recortes."); 
        else:
            for i in range(0, len(faltam), 8):   # lotes de 8: o modelo carrega 1 vez por lote
                subprocess.run([str(py), str(ROOT / "scripts" / "matte.py"), *[str(f) for f in faltam[i:i + 8]]], check=False)
    for row in c.execute("SELECT id, arquivo FROM fotos").fetchall():
        rp = rec_path(row["arquivo"])
        if rp.exists():
            rw, rh = Image.open(rp).size
            c.execute("UPDATE fotos SET recorte=?, rec_larg=?, rec_alt=? WHERE id=?", (rp.relative_to(PUB).as_posix(), rw, rh, row["id"]))
    c.commit()
    cmd_export(c, a)
    pend = c.execute("SELECT COUNT(*) n FROM fotos WHERE status='pendente'").fetchone()["n"]
    print(f"[fotos] pendentes de descrição: {pend}" + ("  -> olhe as imagens e rode: describe-lote arquivo.json" if pend else ""))

def rows(c, a):
    q, par = "SELECT f.*, p.nome FROM fotos f LEFT JOIN pessoas p ON p.slug=f.pessoa WHERE 1=1", []
    if getattr(a, "pessoa", None): q += " AND f.pessoa=?"; par.append(a.pessoa)
    if getattr(a, "pendentes", False): q += " AND f.status='pendente'"
    return c.execute(q + " ORDER BY f.pessoa, f.id", par).fetchall()

def meta(r): return json.loads(r["meta"]) if r["meta"] else {}

def cmd_list(c, a):
    rs = rows(c, a)
    if a.json:
        print(json.dumps([{**dict(r), "meta": meta(r)} for r in rs], ensure_ascii=False, indent=2)); return
    for r in rs:
        m = meta(r)
        print(f"#{r['id']:>3} {r['pessoa']}/{Path(r['arquivo']).name} [{r['status']}] {m.get('enquadramento','?')} | {m.get('expressao','?')} | {(r['descricao'] or '')[:90]}")
    print(f"({len(rs)} fotos)")

def cmd_show(c, a):
    r = c.execute("SELECT * FROM fotos WHERE id=?", (a.id,)).fetchone()
    if not r: sys.exit("id não encontrado")
    print(json.dumps({**dict(r), "meta": meta(r)}, ensure_ascii=False, indent=2))

def cmd_describe(c, a):
    items = json.loads(Path(a.arquivo).read_text(encoding="utf-8"))
    now = time.strftime("%Y-%m-%d %H:%M:%S"); n = 0
    for it in items:
        r = c.execute("SELECT id FROM fotos WHERE id=?", (it["id"],)).fetchone()
        if not r: print(f"[fotos] id {it['id']} não existe, ignorado"); continue
        m = {k: it[k] for k in CAMPOS if k in it}
        c.execute("UPDATE fotos SET descricao=?, meta=?, status='descrita', atualizado_em=? WHERE id=?", (it.get("descricao", ""), json.dumps(m, ensure_ascii=False), now, it["id"])); n += 1
    c.commit(); print(f"[fotos] {n} descrições gravadas"); cmd_export(c, a)

def cmd_pessoa(c, a):
    c.execute("INSERT OR IGNORE INTO pessoas(slug,nome) VALUES(?,?)", (a.slug, a.nome or a.slug))
    if a.nome: c.execute("UPDATE pessoas SET nome=? WHERE slug=?", (a.nome, a.slug))
    if a.notas: c.execute("UPDATE pessoas SET notas=? WHERE slug=?", (a.notas, a.slug))
    c.commit(); cmd_export(c, a)

def cmd_sheet(c, a):
    from PIL import ImageDraw, ImageFont
    rs = rows(c, a)
    if not rs: print("[fotos] nada para mostrar"); return
    out = ROOT / "out" / "fotos-sheets"; out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("folha*.jpg"): old.unlink()
    try: font = ImageFont.truetype("arialbd.ttf", 30)
    except Exception: font = ImageFont.load_default()
    TW, TH = 480, 320
    for s in range(0, len(rs), 8):
        grp = rs[s:s + 8]; sheet = Image.new("RGB", (TW * 4, TH * 2), (30, 30, 30)); d = ImageDraw.Draw(sheet)
        for i, r in enumerate(grp):
            im = Image.open(FOTOS / r["arquivo"]).convert("RGB"); im.thumbnail((TW, TH))
            x0, y0 = (i % 4) * TW, (i // 4) * TH
            sheet.paste(im, (x0 + (TW - im.width) // 2, y0 + (TH - im.height) // 2))
            d.rectangle(((x0, y0), (x0 + 90, y0 + 40)), fill=(255, 225, 77)); d.text((x0 + 8, y0 + 3), f"#{r['id']}", fill=(0, 0, 0), font=font)
        fp = out / f"folha{s // 8 + 1}.jpg"; sheet.save(fp, quality=82); print(f"[fotos] {fp.relative_to(ROOT)}  (ids {grp[0]['id']}–{grp[-1]['id']})")

def cmd_export(c, a):
    L = ["# Índice de fotos para capas (GERADO por `npm run fotos -- export` — não edite à mão)", "",
         "Banco: `research/assets.db`. Para atualizar: `npm run fotos -- scan`. Uso em capa: `\"foto\": \"<caminho do recorte>\"` no `variants.json` (layout `pessoa`).",
         "Escolha a foto pelo **enquadramento, expressão, para onde olha e espaço livre**; texto vai do lado oposto ao do corpo. Evite o que a descrição marca em *evitar*.",
         "Foto nova? `npm run fotos -- scan` → `npm run fotos -- sheet --pendentes` (olhe as folhas) → `npm run fotos -- describe-lote arquivo.json` (campos: id, descricao, enquadramento, pose, expressao, olhar, lado, roupa, fundo_original, iluminacao, qualidade_recorte, usos, evitar).", ""]
    pes = c.execute("SELECT * FROM pessoas ORDER BY slug").fetchall()
    for p in pes:
        fs = c.execute("SELECT * FROM fotos WHERE pessoa=? ORDER BY id", (p["slug"],)).fetchall()
        if not fs: continue
        L.append(f"## {p['nome'] or p['slug']}  (`{p['slug']}`) — {len(fs)} fotos")
        if p["notas"]: L.append(f"_{p['notas']}_")
        L.append("")
        for r in fs:
            m = meta(r)
            L.append(f"### #{r['id']} `{Path(r['arquivo']).name}` — {r['status']}")
            L.append(f"- original: `thumbnails/fotos/{r['arquivo']}` ({r['largura']}x{r['altura']}) | recorte: `{(r['recorte'] or 'AINDA NÃO GERADO').replace('thumbnails/', 'thumbnails/', 1)}`" + (f" ({r['rec_larg']}x{r['rec_alt']})" if r['rec_larg'] else ""))
            if r["descricao"]: L.append(f"- {r['descricao']}")
            for k in CAMPOS:
                if m.get(k): L.append(f"- {k.replace('_', ' ')}: {m[k] if not isinstance(m[k], list) else '; '.join(m[k])}")
            L.append("")
    INDEX.write_text("\n".join(L), encoding="utf-8")
    print(f"[fotos] índice escrito: {INDEX.relative_to(ROOT)}")

def main():
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    s = sp.add_parser("scan"); s.add_argument("--sem-recorte", action="store_true")
    l = sp.add_parser("list"); l.add_argument("--pessoa"); l.add_argument("--pendentes", action="store_true"); l.add_argument("--json", action="store_true")
    sh = sp.add_parser("show"); sh.add_argument("id", type=int)
    d = sp.add_parser("describe-lote"); d.add_argument("arquivo")
    pe = sp.add_parser("pessoa"); pe.add_argument("slug"); pe.add_argument("--nome"); pe.add_argument("--notas")
    sh2 = sp.add_parser("sheet"); sh2.add_argument("--pendentes", action="store_true"); sh2.add_argument("--pessoa")
    sp.add_parser("export")
    a = ap.parse_args(); c = conn()
    {"scan": cmd_scan, "list": cmd_list, "show": cmd_show, "describe-lote": cmd_describe, "pessoa": cmd_pessoa, "sheet": cmd_sheet, "export": cmd_export}[a.cmd](c, a)

if __name__ == "__main__":
    main()
