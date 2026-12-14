// Capturas de revisión: hero tras la intro + página completa, en desktop y móvil.
// Uso: node scripts/capturas.mjs <url> <carpeta> [ronda]
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const [url = 'http://localhost:5211', dir = 'screenshots', ronda = 'r1'] = process.argv.slice(2)
mkdirSync(dir, { recursive: true })
const b = await chromium.launch()
for (const [nombre, vp, movil] of [['desktop', { width: 1440, height: 900 }, false], ['tablet', { width: 820, height: 1180 }, false], ['movil', { width: 390, height: 844 }, true]]) {
  const pg = await b.newPage({ viewport: vp, deviceScaleFactor: movil ? 2 : 1, isMobile: movil, hasTouch: movil })
  const errores = []
  pg.on('pageerror', (e) => errores.push(e.message))
  pg.on('console', (m) => m.type() === 'error' && errores.push(m.text()))
  await pg.goto(url, { waitUntil: 'networkidle' })
  await pg.waitForTimeout(600)
  await pg.screenshot({ path: `${dir}/${ronda}-${nombre}-intro.png` })
  await pg.waitForTimeout(2600)
  await pg.screenshot({ path: `${dir}/${ronda}-${nombre}-hero.png` })
  const alto = await pg.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < alto; y += vp.height * 0.6) {
    await pg.evaluate((y) => window.scrollTo(0, y), y)
    await pg.waitForTimeout(250)
  }
  await pg.waitForTimeout(800)
  await pg.evaluate(() => window.scrollTo(0, 0))
  await pg.waitForTimeout(800)
  await pg.screenshot({ path: `${dir}/${ronda}-${nombre}-full.png`, fullPage: true })
  const cls = await pg.evaluate(() => new Promise((r) => { let v = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) v += e.value }).observe({ type: 'layout-shift', buffered: true }); setTimeout(() => r(v), 300) }))
  const desborde = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  console.log(nombre, 'alto', alto, 'CLS', cls.toFixed(3), 'desborde-x', desborde, errores.length ? 'ERRORES: ' + errores.join(' | ') : 'sin errores')
  await pg.close()
}
await b.close()
