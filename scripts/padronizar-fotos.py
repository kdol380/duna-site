"""Padroniza fotos de produto: fundo branco, 1000x1000, produto centralizado ocupando 84% do lado maior.

Uso:  python3 scripts/padronizar-fotos.py assets/p-novo.jpg [outras fotos...]
Sobrescreve cada arquivo no mesmo formato (JPEG ou WebP). Precisa do Pillow (pip install pillow).
Só funciona em foto com fundo claro e liso; foto com cenário ou fundo colorido é ignorada (aparece no aviso).
"""
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

LADO, OCUPA = 1000, 0.84

def padronizar(caminho):
    src = Image.open(caminho); fmt = src.format
    im = src.convert("RGBA"); W, H = im.size
    rgb = Image.new("RGB", im.size, (255, 255, 255)); rgb.paste(im, mask=im.getchannel("A"))
    px = rgb.load(); borda = []
    for x in range(0, W, max(1, W // 60)): borda += [px[x, 0], px[x, H - 1]]
    for y in range(0, H, max(1, H // 60)): borda += [px[0, y], px[W - 1, y]]
    fundo = tuple(sorted(c[i] for c in borda)[len(borda) // 2] for i in range(3))
    if min(fundo) < 235:
        return f"ignorada (fundo {fundo} não é claro)"
    lut = []
    for c in range(3): lut += [min(255, round(v * 255 / fundo[c])) for v in range(256)]
    rgb = rgb.point(lut)  # fundo vira branco puro
    mascara = ImageChops.difference(rgb, Image.new("RGB", rgb.size, (255, 255, 255))).convert("L").point(lambda v: 255 if v > 14 else 0)
    bb = mascara.getbbox()
    if not bb: return "ignorada (vazia)"
    pad = round(0.04 * max(W, H))
    bb = (max(0, bb[0] - pad), max(0, bb[1] - pad), min(W, bb[2] + pad), min(H, bb[3] + pad))
    prod = rgb.crop(bb); esc = OCUPA * LADO / max(prod.size)
    prod = prod.resize((max(1, round(prod.width * esc)), max(1, round(prod.height * esc))), Image.LANCZOS)
    # borda em degradê: esconde a emenda quando a foto original tinha fundo levemente cinza
    fx = max(1, round(pad * esc)); m = Image.new("L", prod.size, 0)
    ImageDraw.Draw(m).rectangle((fx // 2, fx // 2, prod.width - 1 - fx // 2, prod.height - 1 - fx // 2), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(fx / 2.5))
    tela = Image.new("RGB", (LADO, LADO), (255, 255, 255))
    tela.paste(prod, ((LADO - prod.width) // 2, (LADO - prod.height) // 2), m)
    if fmt == "WEBP": tela.save(caminho, "WEBP", quality=84, method=6)
    else: tela.save(caminho, "JPEG", quality=86, optimize=True, progressive=True)
    return "ok"

if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    for caminho in sys.argv[1:]:
        print(caminho, "→", padronizar(caminho))
