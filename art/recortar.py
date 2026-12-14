"""Recortes de Candela (basado en el enfoque de Sendero, art/recortar.py).

Codex entrega cada recorte sobre un fondo liso azul croma. Con el fondo conocido:
1. Fondo seguro: distancia de color a la mediana del borde < umbral.
2. Banda de borde: píxeles a <= 3 px del fondo. Solo ahí hay alfa parcial.
3. Color de primer plano F: se propaga desde los píxeles opacos vecinos.
4. Alfa = proyección de (I - B) sobre (F - B): modelo I = a*F + (1-a)*B.
5. Descontaminación: C = (I - (1-a)*B) / a, y despill global del azul
   (b <= max(r, g)): en comida nada es azul, así no queda halo sobre el negro.
"""

import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

RAIZ = Path(__file__).resolve().parent
CRUDO = RAIZ / "raw"
REVISION = RAIZ / "revision"
PUBLICO = RAIZ.parent / "public" / "img"


def propagar_color(img, opaco):
    peso = opaco.astype(np.float32)
    acumulado = img * peso[..., None]
    resultado = img.copy()
    pendiente = ~opaco
    for k in (3, 7, 15, 31, 63):
        num = cv2.blur(acumulado, (k, k))
        den = cv2.blur(peso, (k, k))
        ok = (den > 1e-3) & pendiente
        resultado[ok] = num[ok] / den[ok][:, None]
        pendiente &= ~ok
    return resultado


def matte(nombre):
    img = np.asarray(Image.open(CRUDO / f"{nombre}.png").convert("RGB")).astype(np.float32)
    borde = np.concatenate([img[:8].reshape(-1, 3), img[-8:].reshape(-1, 3), img[:, :8].reshape(-1, 3), img[:, -8:].reshape(-1, 3)])
    fondo = np.median(borde, 0).astype(np.float32)
    dif = img - fondo
    dist = np.linalg.norm(dif, axis=2)
    umbral = max(30.0, 3 * float(np.percentile(np.linalg.norm(borde - fondo, axis=1), 95)))
    cielo = dist < umbral
    n, et, st, _ = cv2.connectedComponentsWithStats((~cielo).astype(np.uint8), connectivity=8)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < 120:
            cielo[et == i] = True
    n, et, st, _ = cv2.connectedComponentsWithStats(cielo.astype(np.uint8), connectivity=4)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] < 20:
            cielo[et == i] = False

    cerca = cv2.dilate(cielo.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0
    banda = cerca & ~cielo
    opaco = ~cielo & ~banda
    F = propagar_color(img, opaco)
    FB = F - fondo
    norma = (FB ** 2).sum(2)
    proy = (dif * FB).sum(2) / np.maximum(norma, 1.0)
    alfa = np.ones(dist.shape, np.float32)
    alfa[banda] = np.clip(proy, 0, 1)[banda]
    alfa[cielo] = 0.0
    alfa = np.clip((alfa - 0.05) / 0.9, 0, 1)
    alfa = cv2.GaussianBlur(alfa, (0, 0), 0.6)  # borde suave de 1 px, sin escalones

    a = alfa[..., None]
    limpio = np.where(a > 0.25, (img - (1 - a) * fondo) / np.maximum(a, 1e-3), F)
    color = np.clip(np.where(banda[..., None], limpio, img), 0, 255)
    color[..., 2] = np.minimum(color[..., 2], np.maximum(color[..., 0], color[..., 1]))  # despill azul
    return np.dstack([color, alfa * 255]).round().astype(np.uint8)


def recortar_contenido(rgba, margen=6):
    ys, xs = np.where(rgba[..., 3] > 8)
    y0, y1 = max(ys.min() - margen, 0), min(ys.max() + margen + 1, rgba.shape[0])
    x0, x1 = max(xs.min() - margen, 0), min(xs.max() + margen + 1, rgba.shape[1])
    return rgba[y0:y1, x0:x1]


def guardar(pil, nombre, anchos):
    PUBLICO.mkdir(parents=True, exist_ok=True)
    REVISION.mkdir(parents=True, exist_ok=True)
    for w in anchos:
        p = pil if pil.width <= w else pil.resize((w, round(pil.height * w / pil.width)), Image.LANCZOS)
        p.save(PUBLICO / f"{nombre}-{w}.webp", "WEBP", quality=84, method=6)
    for fondo, tag in (((11, 9, 8), "negro"), ((255, 255, 255), "blanco"), ((255, 91, 20), "naranja")):
        lienzo = Image.new("RGBA", pil.size, fondo + (255,))
        lienzo.alpha_composite(pil)
        lienzo.convert("RGB").save(REVISION / f"{nombre}-{tag}.jpg", quality=88)


def hero():
    rgba = recortar_contenido(matte("hero-burger"))
    guardar(Image.fromarray(rgba, "RGBA"), "hero-burger", (1200, 640))
    print("hero", rgba.shape)


NOMBRES_ING = None  # se asignan por posición: orden de lectura (filas, luego columnas)


def ingredientes(nombres):
    rgba = matte("ingredientes")
    mascara = (rgba[..., 3] > 40).astype(np.uint8)
    unida = cv2.dilate(mascara, np.ones((25, 25), np.uint8))
    n, et, st, cen = cv2.connectedComponentsWithStats(unida, connectivity=8)
    piezas = sorted(range(1, n), key=lambda i: -st[i, cv2.CC_STAT_AREA])[: len(nombres)]
    piezas.sort(key=lambda i: (round(cen[i][1] / (rgba.shape[0] / 2.2)), cen[i][0]))
    for nombre, i in zip(nombres, piezas):
        x, y, w, h = st[i, :4]
        sub = rgba[y : y + h, x : x + w].copy()
        sub[..., 3] = np.where(et[y : y + h, x : x + w] == i, sub[..., 3], 0)
        sub = recortar_contenido(sub, 4)
        guardar(Image.fromarray(sub, "RGBA"), f"ing-{nombre}", (420,))
        print("ing", nombre, sub.shape)


def fotos():
    """Fotos sobre negro: menú, plancha, combo. Solo redimensionar."""
    for p in sorted(CRUDO.glob("m-*.png")):
        img = Image.open(p).convert("RGB")
        for w in (720, 420):
            img.resize((w, w), Image.LANCZOS).save(PUBLICO / f"{p.stem}-{w}.webp", "WEBP", quality=80, method=6)
    for nombre, anchos in (("calidad", (1400, 800)), ("combo", (1600, 900))):
        img = Image.open(CRUDO / f"{nombre}.png").convert("RGB")
        for w in anchos:
            img.resize((w, round(img.height * w / img.width)), Image.LANCZOS).save(PUBLICO / f"{nombre}-{w}.webp", "WEBP", quality=80, method=6)
    av = Image.open(CRUDO / "avatares.png").convert("RGB")
    W, H = av.size
    for k, (cx, cy) in enumerate(((0.25, 0.25), (0.75, 0.25), (0.25, 0.75), (0.75, 0.75))):
        lado = W * 0.36
        caja = (int(cx * W - lado / 2), int(cy * H - lado / 2 - H * 0.02), int(cx * W + lado / 2), int(cy * H + lado / 2 - H * 0.02))
        av.crop(caja).resize((128, 128), Image.LANCZOS).save(PUBLICO / f"avatar-{k + 1}.webp", "WEBP", quality=82, method=6)


def iconos():
    for n in ("carne", "pan", "salsa"):
        rgba = recortar_contenido(matte(f"icono-{n}"))
        guardar(Image.fromarray(rgba, "RGBA"), f"icono-{n}", (280,))
        print(n, rgba.shape)


if __name__ == "__main__":
    que = sys.argv[1:] or ["hero", "fotos"]
    PUBLICO.mkdir(parents=True, exist_ok=True)
    if "hero" in que:
        hero()
    if "ingredientes" in que:
        ingredientes(["pan", "carne", "queso", "tocineta", "lechuga", "cebolla", "pepinillos"])
    if "fotos" in que:
        fotos()
    if "iconos" in que:
        iconos()
