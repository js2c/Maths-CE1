"""Maquette validée du bas du cou de la mascotte : fondu et bulles (décisions du parent des 2 et 3 décembre 2026, fiche 27).

Usage, depuis ce dossier :
  python3 fondu-bulles.py fixe                                   -> out/<écran>-K*.png (trois instants, sur les deux captures)
  python3 fondu-bulles.py anim ../../../art/mascotte/v/talk-a.mp4  -> out/fondu-bulles.mp4 (14 s, 24 images/s ; ffmpeg requis)

C'est une référence de rendu, pas du code de l'application : l'application refait le fondu dans le traitement
qui retire déjà le fond vert (engine/mascotte.js) et dessine les bulles en direct. Les valeurs ci-dessous sont
celles validées par le parent (README.md de ce dossier).
Coordonnées « logiques » : celles de l'écran 1280 × 800 ; la mascotte est la boîte (22, 136, 210, 280)."""
import math, random, sys, os, subprocess, glob
import numpy as np
from PIL import Image, ImageDraw
ICI = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(ICI, "sources"); SP = os.path.join(ICI, "out")
os.makedirs(SP, exist_ok=True); MODE = sys.argv[1]
BX, BY, BW, BH = 22, 136, 210, 280
KV = BW / 450                                  # image vidéo -> logique
def ss(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1); return t*t*(3 - 2*t)

# ---------- 1. le fondu, dans l'espace de l'image vidéo (450 × 600) ----------
rng = np.random.default_rng(7)
def bruit1d(n, echelles):
    x = np.arange(n, dtype=float); v = np.zeros(n)
    for (periode, amp) in echelles:
        ph = rng.uniform(0, 2*math.pi); v += amp*np.sin(2*math.pi*x/periode + ph)
    return v
XX, YY = np.meshgrid(np.arange(450, dtype=float), np.arange(600, dtype=float))
from PIL import ImageFilter
# la coupe réelle, colonne par colonne (elle ne bouge pas d'un clip à l'autre, à 3 px près)
_al = np.asarray(Image.open(f"{SRC}/mascotte.png"))[..., 3] > 128
coupe = np.array([(np.where(_al[:, x])[0].max() if _al[:, x].any() else 590) for x in range(450)], float)
coupe = np.convolve(np.pad(coupe, 15, mode="edge"), np.ones(31)/31, mode="same")[15:-15]
centre = 205
# le haut du fondu : sous le menton au centre (il descend jusqu'à 565 dans les hochements), plus haut sur les côtés
L = 25 + 13*ss(50, 120, np.abs(np.arange(450) - centre))
haut = np.minimum(coupe - L, 999)[None, :]
bas = (coupe + 1)[None, :]
# une lisière en nuages (bruit 2D lissé), pas en stries
def nuage(sigma, graine):
    r = np.random.default_rng(graine).normal(0, 1, (600, 450)).astype(np.float32)
    im = Image.fromarray(((r*40) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(sigma))
    v = np.asarray(im).astype(float) - 128; return v/ (np.abs(v).max() + 1e-6)
N = 0.6*nuage(5, 1) + 0.4*nuage(2.2, 2)
D = (YY - haut)/(bas - haut) + 0.22*N
D = np.where(YY >= bas, 1.0, D)
M = 1 - ss(0.0, 1.0, D)
M *= 1 - (1 - ss(56, 80, XX)) * ss(498, 520, YY)      # le col sombre qui dépasse à gauche
K = ss(-0.1, 0.8, D)                                   # profondeur : flou et teinte d'eau
TEINTE = np.array([38, 124, 140], float)

def cle(rgb):
    a = rgb.astype(float) / 255
    g = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); t = np.clip((g - 0.098)/(0.275 - 0.098), 0, 1)
    al = 1 - t*t*(3 - 2*t)
    g2 = np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2]) + 0.02)
    a[..., 1] = np.where(al < 0.999, g2, a[..., 1])
    return a*255, al

def mascotte_fondue(rgb, avec_fondu=True):
    c, al = cle(rgb)
    if avec_fondu:
        pm = np.dstack([c*al[..., None], al*255]).clip(0, 255).astype(np.uint8)
        flou = np.asarray(Image.fromarray(pm, "RGBA").filter(ImageFilter.GaussianBlur(2.4))).astype(float)
        fa = np.maximum(flou[..., 3:4]/255, 1e-4); fc = flou[..., :3]/fa
        k = K[..., None]
        c = c*(1 - 0.85*k) + fc*0.85*k                  # le bas du cou, vu à travers l'eau
        c = c*(1 - 0.32*k) + TEINTE*0.32*k
        al = al*M
    out = np.dstack([c, al*255]).clip(0, 255).astype(np.uint8)
    return Image.fromarray(out, "RGBA")

# ---------- 2. les bulles : un petit système déterministe ----------
class Bulle: pass
def semer(duree, graine=11):
    R = random.Random(graine); bs = []
    cut = BY + 590*KV                            # la coupe, en logique (≈ 411)
    CX = BX + 96                                 # l'axe du cou
    def ajoute(tb, x, y, r, vy, vie, amp, freq, plan, z=1, dx=0.0, ev=0.0):
        b = Bulle(); b.tb, b.x, b.y, b.r, b.vy, b.vie, b.amp, b.freq, b.plan, b.z, b.dx, b.ev = tb, x, y, r, vy, vie, amp, freq, plan, z, dx, ev
        b.ph = R.uniform(0, 6.28); b.sq = R.uniform(0, 6.28); bs.append(b)
    T0 = -12.0
    # 1. les chapelets des côtés, devant : ils s'écartent en montant (s'épanouissent)
    for (sx0, cote, cadence) in [(BX + 30, -1, 1.0), (BX + 162, 1, 0.95)]:
        t = T0
        while t < duree:
            t += R.expovariate(cadence) + 0.3
            n = R.choice([1, 2, 3, 3, 4, 5, 6]); tt = t
            x0 = sx0 + 9*math.sin(0.31*t + sx0) + 5*math.sin(0.83*t)
            y0 = cut + R.choice([R.uniform(2, 14)]*3 + [R.uniform(14, 34)])     # parfois elles viennent de plus bas
            ev = cote*R.uniform(0.6, 2.6)
            for j in range(n):
                tt += R.uniform(0.06, 0.2)
                gros = (j == 0 and R.random() < 0.35)
                r = R.uniform(5.0, 7.2) if gros else R.uniform(2.2, 4.4)*(1 - 0.06*j)
                ajoute(tt, x0 + R.gauss(0, 2.5), y0 + R.uniform(-2, 4), r, R.uniform(15, 22) + 1.5*r, R.uniform(3.0, 5.0)*(1 if r > 3.2 else 0.65),
                       R.uniform(1.0, 3.0), R.uniform(1.0, 2.2), "avant", 1 if R.random() < 0.8 else 0, cote*R.uniform(0.5, 3), ev)
    # 2. derrière la tête : des panaches qui partent sous le cou et montent haut ; la tête les cache en passant
    t = T0
    while t < duree:
        t += R.expovariate(0.9) + 0.3
        x0 = CX + R.uniform(-90, 90); y0 = cut + R.uniform(0, 40)
        n = R.choice([3, 4, 5, 6, 8, 10]); tt = t
        for j in range(n):
            tt += R.uniform(0.07, 0.22)
            r = R.uniform(4.2, 6.5) if (j == 0 and R.random() < 0.4) else R.uniform(1.8, 4.0)
            ecart = (x0 - CX)/70
            ajoute(tt, x0 + R.gauss(0, 3), y0, r, R.uniform(16, 24) + 1.5*r, R.uniform(3.5, 6.0), R.uniform(1.2, 3.5), R.uniform(0.9, 2),
                   "arriere", 1 if R.random() < 0.6 else 0, 4*ecart + R.gauss(0, 1.5), 2.2*ecart + R.gauss(0, 0.6))
    # 3 bis. des chapelets qui montent du fond, sous la mascotte, et s'éteignent autour de la coupe
    t = T0
    while t < duree:
        t += R.expovariate(1.5) + 0.15
        x0 = CX + R.gauss(0, 42); x0 = max(CX - 95, min(CX + 95, x0)); y0 = cut + R.uniform(22, 75)
        n = R.choice([2, 3, 3, 4, 5]); tt = t; ev = R.gauss(0, 0.8)
        for j in range(n):
            tt += R.uniform(0.07, 0.2)
            r = R.uniform(1.8, 3.8)*(1 - 0.08*j)
            ajoute(tt, x0 + R.gauss(0, 2), y0, r, R.uniform(18, 26), R.uniform(2.4, 4.4), R.uniform(0.8, 2.4), R.uniform(1, 2.2),
                   "avant", 1 if R.random() < 0.75 else 0, R.gauss(0, 1.2), ev)
    # 3. la mousse le long de la coupe, devant, très courte
    t = T0
    while t < duree:
        t += R.expovariate(14)
        u = R.betavariate(1.4, 1.4); x = BX + 14 + u*158
        ajoute(t, x + R.gauss(0, 3), cut + R.uniform(-8, 6), R.choice([R.uniform(1.0, 1.7)]*2 + [R.uniform(1.8, 2.8)]), R.uniform(4, 10),
               R.uniform(0.8, 1.9), R.uniform(0.3, 1.0), R.uniform(1.5, 3.5), "avant", 1)
    # 4. des bulles lointaines, plus bas et plus au large, pâles : l'eau autour n'est pas vide
    t = T0
    while t < duree:
        t += R.expovariate(4.0)
        x = CX + max(-105, min(105, R.gauss(0, 50))); y = cut + R.uniform(8, 85)
        ajoute(t, x, y, R.uniform(1.0, 2.6), R.uniform(10, 18), R.uniform(2.2, 4.5), R.uniform(0.8, 2.5), R.uniform(1, 2.5), "arriere", 0,
               (x - CX)/60, 0.3*(x - CX)/60)
    return bs

def etat(b, t):
    a = t - b.tb
    if a < 0 or a > b.vie: return None
    k = a / b.vie
    y = b.y - b.vy*a - 2.2*a*a
    x = b.x + b.amp*math.sin(b.freq*a*2.6 + b.ph) + b.dx*a + b.ev*a*a
    petite = b.r < 2.8
    r = b.r*(0.45 + 0.55*min(1, a/0.25))*((1 - 0.35*k) if petite else (1 + 0.15*k))
    al = min(1, a/0.35)*(1 - ss(0.45 if petite else 0.7, 1.0, np.array(k)).item())
    if y < 140: al *= max(0, (y - 105)/35)     # rien sous la frise ni sur le bouton de la maison
    if x > 268: al *= max(0, (300 - x)/32)     # ni sur l'énoncé
    return x, y, r, al

def dessiner_plan(t, bs, S, ox, oy, W, H, plan, z):
    l = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(l)
    for b in sorted(bs, key=lambda b: b.r):
        if b.plan != plan or b.z != z: continue
        e = etat(b, t)
        if not e: continue
        x, y, r, al = e
        al *= 1.0 if z else 0.6
        if al <= 0.01: continue
        cx, cy = (x - ox)*S, (y - oy)*S
        sq = 0.06*math.sin(t*7 + b.sq) if r > 3 else 0
        rx, ry = r*(1 + sq)*S, r*(1 - sq)*S
        box = [cx - rx, cy - ry, cx + rx, cy + ry]
        if r < 2.0:
            d.ellipse(box, fill=(225, 245, 252, int(110*al)), outline=(240, 252, 255, int(215*al)), width=max(1, int(0.45*S)))
            continue
        w = max(1, int((0.45 + 0.09*r)*S))
        d.ellipse(box, fill=(205, 236, 246, int(38*al)))
        d.ellipse(box, outline=(232, 249, 255, int(200*al)), width=w)
        d.arc(box, 10, 120, fill=(250, 255, 255, int(235*al)), width=int(w*1.7))
        d.arc([cx - rx*0.62, cy - ry*0.62, cx + rx*0.62, cy + ry*0.62], 200, 250, fill=(255, 255, 255, int(170*al)), width=max(1, int(w*0.9)))
        hr = max(0.5, 0.2*r)*S; hx, hy = cx - 0.42*rx, cy - 0.42*ry
        d.ellipse([hx - hr, hy - hr*0.8, hx + hr, hy + hr*0.8], fill=(255, 255, 255, int(240*al)))
    return l

def dessiner(t, bs, S, ox, oy, W, H, plan):
    l = dessiner_plan(t, bs, S, ox, oy, W, H, plan, 0).filter(ImageFilter.GaussianBlur(S*0.5))
    l.alpha_composite(dessiner_plan(t, bs, S, ox, oy, W, H, plan, 1)); return l

def composer(fond, m, t, bs, S, ox, oy, W, H, mx, my):
    img = fond.copy()
    arr = dessiner(t, bs, S*SUP, ox, oy, W*SUP, H*SUP, "arriere").resize((W, H), Image.LANCZOS); img.alpha_composite(arr)
    img.alpha_composite(m, (mx, my))
    av = dessiner(t, bs, S*SUP, ox, oy, W*SUP, H*SUP, "avant").resize((W, H), Image.LANCZOS); img.alpha_composite(av)
    return img

# ---------- 3. sorties ----------
SC = 2                                           # captures à densité 2
SUP = 3                                          # suréchantillonnage des bulles
bs = semer(18.0)
if MODE == "fixe":
    frame = np.asarray(Image.open(f"{SRC}/frame.png").convert("RGB"))
    m = mascotte_fondue(frame).resize((BW*SC, BH*SC), Image.LANCZOS)
    for ecran in ["accueil", "additions"]:
        fond = Image.open(f"{SRC}/{ecran}-sans.jpg").convert("RGBA").crop((0, 0, 640*SC, 600*SC))
        for nom, t in [("K", 4.3), ("K2", 6.1), ("K3", 8.2)]:
            img = composer(fond, m, t, bs, SC, 0, 0, 640*SC, 600*SC, BX*SC, BY*SC)
            plein = Image.open(f"{SRC}/{ecran}-sans.jpg").convert("RGBA"); plein.paste(img, (0, 0))
            plein.convert("RGB").save(f"{SP}/{ecran}-{nom}.png")
    print("fixe ok")
else:
    os.makedirs(f"{SP}/anim", exist_ok=True)
    for f in glob.glob(f"{SP}/anim/*"): os.remove(f)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", sys.argv[2], f"{SP}/anim/src_%04d.png"], check=True)
    srcs = sorted(glob.glob(f"{SP}/anim/src_*.png"))
    OX, OY, OW, OH = 0, 90, 340, 480
    fond = Image.open(f"{SRC}/additions-sans.jpg").convert("RGBA").crop((OX*SC, OY*SC, (OX + OW)*SC, (OY + OH)*SC))
    n = len(srcs); tours = 2                     # deux passages du clip : 14 s
    for i in range(n*tours):
        t = 2.0 + i/24
        m = mascotte_fondue(np.asarray(Image.open(srcs[i % n]).convert("RGB"))).resize((BW*SC, BH*SC), Image.LANCZOS)
        img = composer(fond, m, t, bs, SC, OX, OY, OW*SC, OH*SC, (BX - OX)*SC, (BY - OY)*SC)
        img.convert("RGB").save(f"{SP}/anim/out_{i:04d}.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "24", "-i", f"{SP}/anim/out_%04d.png", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "17", f"{SP}/fondu-bulles.mp4"], check=True)
    print("anim ok", n*tours)
