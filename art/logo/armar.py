"""Arma el isotipo y el logo horizontal de Candela en SVG (texto ya convertido a paths)."""
from pathlib import Path
from texto_a_path import texto

RAIZ = Path(__file__).resolve().parents[2]
SALIDA = RAIZ / "public"
FUENTES = RAIZ / "node_modules/@fontsource/big-shoulders-display/files"
NAR = "#FF5B14"

# Llama con dos cortes horizontales: la base de la llama es una pila smash (pan, carne, pan).
LLAMA = "M50 3C59 22 85 37 85 73C85 99 69 117 50 117C31 117 15 99 15 73C15 57 23 45 34 37C33 49 37 57 44 59C40 39 44 19 50 3Z"
CORTES = '<rect y="78" width="100" height="6"/><rect y="95" width="100" height="6"/>'


def isotipo(color, id_):
    return (f'<mask id="{id_}" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="120">'
            f'<rect width="100" height="120" fill="#fff"/><g fill="#000">{CORTES}</g></mask>'
            f'<path d="{LLAMA}" fill="{color}" mask="url(#{id_})"/>')


(SALIDA / "isotipo.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120">{isotipo(NAR, "c")}</svg>\n')
(SALIDA / "favicon.svg").write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="30" fill="#0B0908"/>'
    f'<g transform="translate(24 10) scale(.8)">{isotipo(NAR, "f")}</g></svg>\n')

# Horizontal: CANDELA alineado con la llama (de y=14 a y=86), SMASH BURGERS debajo del mismo ancho
d_c, ancho = texto(FUENTES / "big-shoulders-display-latin-900-normal.woff", "CANDELA", 74)
d_t, _ = texto(FUENTES / "big-shoulders-display-latin-800-normal.woff", "SMASH BURGERS", 17, ancho=ancho)
x0 = 112


def horizontal(color_txt, id_):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {x0 + ancho:.1f} 120">{isotipo(NAR, id_)}'
            f'<path transform="translate({x0} 13)" d="{d_c}" fill="{color_txt}"/>'
            f'<path transform="translate({x0} 98)" d="{d_t}" fill="{NAR}"/></svg>\n')


(SALIDA / "logo-candela.svg").write_text(horizontal("#FFFFFF", "h"))
(SALIDA / "logo-candela-negro.svg").write_text(horizontal("#0B0908", "n"))
print("ancho", round(x0 + ancho, 1))

# Vertical para la bolsa kraft: llama arriba, CANDELA y SMASH BURGERS debajo, tinta café de imprenta
ESC = 300 / ancho
(SALIDA / "logo-bolsa.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">'
    f'<g transform="translate(100 0)">{isotipo(NAR, "b")}</g>'
    f'<g transform="translate(0 146) scale({ESC:.4f})"><path d="{d_c}" fill="#3b2212"/>'
    f'<path transform="translate(0 85)" d="{d_t}" fill="#3b2212"/></g></svg>\n')
