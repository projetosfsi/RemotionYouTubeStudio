"""Remove o fundo de fotos de pessoas (BiRefNet via rembg) -> PNG com transparência.

Uso (na raiz do projeto):
  npm run matte -- [arquivo-ou-pasta ...] [--model birefnet-portrait|birefnet-general] [--no-erode] [--force]
Entrada padrão: public/thumbnails/fotos/<pessoa>/*.jpg (procura em subpastas).
Saída: public/thumbnails/recortes/<pessoa>/<foto>.png (cache: pula se já existe, use --force).
Use a saída no campo "foto" das capas (ex.: "thumbnails/recortes/andre/foto.png").
Licenças: BiRefNet = MIT. Evite os modelos RMBG-1.4/2.0 (não comercial) e @imgly/background-removal (AGPL).
"""
import argparse, sys, time
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
FOTOS = ROOT / "public" / "thumbnails" / "fotos"
RECORTES = ROOT / "public" / "thumbnails" / "recortes"
EXT = {".jpg", ".jpeg", ".png", ".webp"}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="*")
    ap.add_argument("--model", default="birefnet-portrait")
    ap.add_argument("--out", default=None, help="pasta de saída (padrão: public/thumbnails/recortes/<pessoa>/)")
    ap.add_argument("--no-erode", action="store_true", help="não erode a máscara em 1 px")
    ap.add_argument("--no-crop", action="store_true", help="não corta a margem transparente em volta da pessoa")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--max", type=int, default=2200, help="lado maior máximo da imagem de entrada (px)")
    a = ap.parse_args()

    files = []
    for x in (a.inputs or [str(FOTOS)]):
        p = Path(x)
        files += sorted(q for q in p.rglob("*") if q.suffix.lower() in EXT) if p.is_dir() else [p]
    if not files:
        print("Nenhuma foto encontrada. Coloque fotos em public/thumbnails/fotos/<pessoa>/", file=sys.stderr); sys.exit(1)

    from rembg import new_session, remove   # import tardio: carrega onnxruntime
    sess = None
    for f in files:
        f = f.resolve()
        if a.out:
            out = Path(a.out)
        elif FOTOS in f.parents:
            out = RECORTES / f.parent.relative_to(FOTOS)      # espelha <pessoa>/
        else:
            out = RECORTES / "avulsas"
        out.mkdir(parents=True, exist_ok=True)
        dst = out / (f.stem + ".png")
        if dst.exists() and not a.force and dst.stat().st_mtime >= f.stat().st_mtime:
            print(f"[matte] {f.name}: já existe ({dst.name}), pulando"); continue
        if sess is None:
            print(f"[matte] carregando modelo {a.model} (1ª vez baixa os pesos, ~1 GB)…"); sess = new_session(a.model)
        t = time.time()
        im = Image.open(f).convert("RGB")
        if max(im.size) > a.max:
            im.thumbnail((a.max, a.max), Image.LANCZOS)
        res = remove(im, session=sess)               # RGBA
        if not a.no_erode:
            r, g, b, al = res.split()
            al = al.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.7))  # tira halo de 1 px
            res = Image.merge("RGBA", (r, g, b, al))
        if not a.no_crop:   # corta a margem transparente (bbox da pessoa + 24 px)
            bbox = res.split()[3].point(lambda v: 255 if v > 12 else 0).getbbox()
            if bbox:
                x0, y0, x1, y1 = bbox; pad = 24
                res = res.crop((max(0, x0 - pad), max(0, y0 - pad), min(res.width, x1 + pad), min(res.height, y1 + pad)))
        res.save(dst)
        print(f"[matte] {f.name} -> {dst.relative_to(ROOT) if dst.is_relative_to(ROOT) else dst} ({time.time()-t:.1f}s)")

if __name__ == "__main__":
    main()
