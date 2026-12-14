# Candela Smash Burgers

Landing de una hamburguesería smash ficticia en Medellín y Bogotá. Úsala para practicar: cámbiale el nombre, los colores, las fotos y el menú, y hazla tuya.

![Hero](screenshots-entrega/hamburguesas-hero.png)
![Carta](screenshots-entrega/hamburguesas-menu.png)

## Arráncala en 2 minutos

Necesitas Node 20 o más nuevo.

```bash
npm install
npm run dev
```

Abre http://localhost:5210

Para la versión de producción:

```bash
npm run build
npm run preview
```

## Qué trae

- **Hero animado:** la hamburguesa cae, se aplasta y los ingredientes salen flotando. Se mueven con el mouse y con el scroll.
- **Franja de pedido** con la curva central y el botón de WhatsApp.
- **Carta** con 4 tabs y un carrito que suma en el botón "Pedir ya".
- **Cero atajos:** tarjetas en 3D que se inclinan con el mouse.
- **Combo, eventos y footer** con las 4 sedes.
- **Movimiento reducido:** si el sistema lo pide, todo aparece quieto.

## Stack

Vite, React, TypeScript, Tailwind CSS v4, framer-motion y lenis (scroll suave).

## Dónde está cada cosa

| Carpeta o archivo | Qué hay |
|---|---|
| `src/Hero.tsx` | El hero completo y sus animaciones |
| `src/Secciones.tsx` | Nav, pedido, carta, cero atajos, combo, eventos y footer |
| `src/datos.ts` | Menú, precios y sedes. Empieza a cambiar por aquí |
| `src/index.css` | Colores, fuentes y animaciones en CSS |
| `public/img` | Fotos finales en webp |
| `public/fonts` | Anton (titulares) y Bricolage Grotesque (texto) |
| `art/prompts` | Los prompts con los que se generó cada imagen |
| `art/raw` | Las imágenes originales, antes de recortar |
| `art/recortar.py` | Quita el fondo azul y exporta los webp |
| `art/logo` | Scripts que arman el logo en SVG |
| `scripts` | Capturas y pruebas con Playwright |
| `reference/inspiracion.md` | La referencia que inspiró el diseño |

## Cómo se hicieron las imágenes

Todas salieron de Codex CLI con su generador de imágenes, usando el plan de ChatGPT. Cada prompt pide el objeto sobre un fondo azul plano (#0033FF) para poder recortarlo después.

1. Genera las que falten (salta las que ya existen):

   ```bash
   ./art/generar.sh
   ```

2. Recorta y exporta a `public/img` (necesitas [uv](https://docs.astral.sh/uv/)):

   ```bash
   uv run --with opencv-python-headless --with numpy --with pillow python art/recortar.py hero ingredientes fotos iconos
   ```

## Rehacer el logo

El logo de `public/` usa la fuente Big Shoulders. Para regenerarlo, instálala primero:

```bash
npm install -D @fontsource/big-shoulders-display
uv run --with fonttools python art/logo/armar.py
```

## Probar en varios tamaños

Con el servidor corriendo:

```bash
node scripts/capturas.mjs http://localhost:5210 capturas r1
```

Saca capturas en 390, 820 y 1440 px, y avisa si hay saltos de layout, desborde horizontal o errores en consola.

## Ideas para practicar

1. Cambia la marca: nombre, colores en `src/index.css` y el menú en `src/datos.ts`.
2. Conecta "Pedir ya" a tu número real de WhatsApp.
3. Genera fotos nuevas para otro tipo de comida con los prompts de `art/prompts`.
4. Agrega una sección nueva, por ejemplo reseñas o un mapa de sedes.

La marca, las sedes, las cifras y las personas son inventadas.
