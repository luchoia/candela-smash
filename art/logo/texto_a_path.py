"""Convierte un texto a un path SVG con la fuente dada (para el logo sin depender de fuentes)."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen


def texto(fuente, cadena, alto, ancho=None, tracking=0.0):
    """Devuelve (d, ancho) del texto escalado a `alto` de mayúscula.
    Con `ancho`, el tracking se calcula para llenar ese ancho exacto."""
    f = TTFont(fuente)
    cmap, gs = f.getBestCmap(), f.getGlyphSet()
    cap = f["OS/2"].sCapHeight
    esc = alto / cap
    natural = sum(gs[cmap[ord(ch)]].width for ch in cadena)
    paso = tracking * f["head"].unitsPerEm
    if ancho:
        paso = (ancho / esc - natural) / (len(cadena) - 1)
    pen = SVGPathPen(gs)
    x = 0
    for ch in cadena:
        g = cmap[ord(ch)]
        gs[g].draw(TransformPen(pen, (esc, 0, 0, -esc, x * esc, alto)))
        x += gs[g].width + paso
    return pen.getCommands(), (x - paso) * esc
