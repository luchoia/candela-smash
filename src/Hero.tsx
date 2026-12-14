import { motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion, type MotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { irA } from './scroll'

// Cuándo cae la hamburguesa: todo lo demás se encadena a este instante
const CAIDA = 0.55
const ATERRIZA = CAIDA + 0.62

// x, y: desktop (% del hero). xm, ym, wm: móvil (wm 0 = no sale en móvil)
const INGREDIENTES = [
  { n: 'pan', x: 5, y: 15, w: 190, xm: 78, ym: 33, wm: 84, prof: 0.7, r: -14, t: 7 },
  { n: 'tocineta', x: 78, y: 14, w: 230, xm: 0, ym: 0, wm: 0, prof: 0.55, r: 10, t: 6.4 },
  { n: 'lechuga', x: -3, y: 47, w: 210, xm: 0, ym: 0, wm: 0, prof: 1.25, r: 18, t: 8 },
  { n: 'queso', x: 9, y: 76, w: 160, xm: -6, ym: 33, wm: 80, prof: 0.9, r: -8, t: 6.8 },
  { n: 'carne', x: 86, y: 60, w: 230, xm: 0, ym: 0, wm: 0, prof: 1.1, r: 12, t: 7.4 },
  { n: 'cebolla', x: 74, y: 84, w: 120, xm: 0, ym: 0, wm: 0, prof: 0.6, r: 20, t: 5.8 },
  { n: 'pepinillos', x: 19, y: 86, w: 100, xm: 0, ym: 0, wm: 0, prof: 0.45, r: -20, t: 6.2 },
]

// Puntos sobre la foto de la hamburguesa (en % de la imagen) y hacia dónde sale la línea
const CALLOUTS = [
  { txt: 'Pan brioche horneado hoy', ax: 24, ay: 16, dx: -230, dy: 26 },
  { txt: 'Queso que chorrea', ax: 21, ay: 62, dx: -190, dy: 30 },
  { txt: 'Tocineta bien crocante', ax: 93, ay: 53, dx: 150, dy: -70 },
  { txt: 'Carne 100% res, madurada', ax: 90, ay: 70, dx: 150, dy: 12 },
]

// Con movimiento reducido todo nace en su estado final (initial = false)
function useIni() {
  const quieto = useReducedMotion()
  return <T,>(v: T) => (quieto ? false : v)
}

const CHISPAS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  t: 6 + ((i * 7) % 6),
  d: -((i * 1.3) % 9),
  x: ((i % 5) - 2) * 30,
}))

function Letras({ texto, delay, className }: { texto: string; delay: number; className: string }) {
  const ini = useIni()
  return (
    <span aria-hidden className={`flex justify-center ${className}`}>
      {[...texto].map((l, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.02em]">
          <motion.span
            className="inline-block"
            initial={ini({ y: '105%' })}
            animate={{ y: 0 }}
            transition={{ delay: delay + i * 0.045, duration: 0.8, ease: [0.2, 0.9, 0.2, 1] }}
          >
            {l === ' ' ? ' ' : l}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

function Ingrediente({ ing, i, p, mx, my }: { ing: (typeof INGREDIENTES)[number]; i: number; p: MotionValue<number>; mx: MotionValue<number>; my: MotionValue<number> }) {
  const sy = useTransform(p, [0, 1], [0, -420 * ing.prof])
  const px = useTransform(mx, (v) => v * 26 * ing.prof)
  const py = useTransform(my, (v) => v * 18 * ing.prof)
  const ini = useIni()
  const ancho = `clamp(${ing.wm || 60}px, ${(ing.w / 14.4).toFixed(2)}vw, ${ing.w}px)`
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute left-[var(--xm)] top-[var(--ym)] md:left-[var(--x)] md:top-[var(--y)] ${ing.wm ? '' : 'hidden md:block'} ${ing.prof > 1.2 ? 'z-30' : 'z-0'}`}
      style={{ ['--x' as string]: `${ing.x}%`, ['--y' as string]: `${ing.y}%`, ['--xm' as string]: `${ing.xm}%`, ['--ym' as string]: `${ing.ym}%`, width: ancho, y: sy }}
    >
      <motion.div style={{ x: px, y: py }}>
        <motion.div
          initial={ini({ opacity: 0, scale: 0.3, x: `${(48 - ing.x) * 0.9}vw`, y: `${(46 - ing.y) * 0.7}vh` })}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          transition={{ delay: ATERRIZA + 0.04 * i, type: 'spring', stiffness: 90, damping: 14 }}
        >
          <div className="flotar" style={{ ['--r0' as string]: `${ing.r}deg`, ['--r1' as string]: `${ing.r + 6}deg`, ['--t' as string]: `${ing.t}s`, ['--d' as string]: `${-i}s` }}>
            <img
              src={`/img/ing-${ing.n}-420.webp`}
              alt=""
              width={420}
              height={300}
              className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
              style={ing.prof > 1.2 ? { filter: 'blur(1.5px)' } : undefined}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function Callout({ c, i }: { c: (typeof CALLOUTS)[number]; i: number }) {
  const izq = c.dx < 0
  const w = Math.abs(c.dx)
  const h = Math.abs(c.dy)
  const codo = w * 0.45
  // el SVG nace en el punto de la hamburguesa y crece hacia la etiqueta
  const d = `M ${izq ? w : 0} ${c.dy < 0 ? h : 0} L ${izq ? w - codo : codo} ${c.dy < 0 ? 0 : h} L ${izq ? 0 : w} ${c.dy < 0 ? 0 : h}`
  const dl = ATERRIZA + 0.35 + i * 0.12
  const ini = useIni()
  return (
    <div className="absolute z-20 hidden xl:block" style={{ left: `${c.ax}%`, top: `${c.ay}%` }}>
      <span className="latido absolute -left-[5px] -top-[5px] size-[10px] rounded-full bg-brasa ring-4 ring-negro/60">
        <motion.span className="absolute inset-0 rounded-full bg-brasa" initial={ini({ scale: 0 })} animate={{ scale: 1 }} transition={{ delay: dl, type: 'spring' }} />
      </span>
      <svg width={w} height={h} className="absolute overflow-visible" style={{ left: izq ? -w : 0, top: c.dy < 0 ? -h : 0 }}>
        <motion.path d={d} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={1.25} initial={ini({ pathLength: 0 })} animate={{ pathLength: 1 }} transition={{ delay: dl, duration: 0.7, ease: 'easeInOut' }} />
      </svg>
      <motion.span
        className="absolute whitespace-nowrap rounded-full border border-white/15 bg-negro/70 px-3.5 py-1.5 text-[13px] font-medium text-white backdrop-blur-md"
        style={{ left: c.dx, top: c.dy, translate: izq ? '-100% -50%' : '0 -50%' }}
        initial={ini({ opacity: 0, x: izq ? 12 : -12 })}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: dl + 0.55, duration: 0.5 }}
      >
        {c.txt}
      </motion.span>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const quieto = useReducedMotion()
  const ini = useIni()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 50, damping: 18 })
  const smy = useSpring(my, { stiffness: 50, damping: 18 })
  const yHamburguesa = useTransform(p, [0, 1], [0, 160])
  const yTitulo = useTransform(p, [0, 1], [0, -90])
  const xFantasma = useTransform(p, [0, 1], ['0%', '-12%'])
  const rotHamburguesa = useTransform(smx, (v) => v * 3)

  useEffect(() => {
    if (quieto) return
    const mover = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => window.removeEventListener('pointermove', mover)
  }, [quieto, mx, my])

  return (
    <section ref={ref} id="inicio" className="grano relative isolate overflow-hidden bg-negro pb-28 pt-28 text-white md:pb-44 md:pt-32">
      {/* resplandor de la plancha */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-[46%] -z-10 aspect-square w-[130vw] -translate-x-1/2 -translate-y-1/2 rounded-full md:w-[78vw]"
        style={{ background: 'radial-gradient(closest-side, rgba(255,91,20,0.42), rgba(255,91,20,0.12) 55%, transparent 75%)' }}
        initial={ini({ opacity: 0, scale: 0.6 })}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: ATERRIZA - 0.1, duration: 1.2, ease: 'easeOut' }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] overflow-hidden">
        {CHISPAS.map((c, i) => (
          <span key={i} className="chispa" style={{ left: c.left, ['--t' as string]: `${c.t}s`, ['--d' as string]: `${c.d}s`, ['--x' as string]: `${c.x}px` }} />
        ))}
      </div>

      {/* marca gigante detrás */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-[18%] -z-10 flex justify-center" style={{ x: xFantasma }}>
        <motion.span
          className="display hueco whitespace-nowrap text-[42vw] text-white/[0.13] md:text-[30vw]"
          initial={ini({ opacity: 0, scale: 1.08 })}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        >
          Candela
        </motion.span>
      </motion.div>

      {INGREDIENTES.map((ing, i) => (
        <Ingrediente key={ing.n} ing={ing} i={i} p={p} mx={smx} my={smy} />
      ))}

      <div className="relative mx-auto max-w-[1440px] px-5">
        <h1 className="sr-only">Smash sin miedo</h1>
        <motion.div style={{ y: yTitulo }} className="display relative z-0 text-center">
          <Letras texto="Smash" delay={0.1} className="text-[34vw] md:text-[min(26vw,30vh)]" />
        </motion.div>

        {/* la hamburguesa cae sobre el titular */}
        <div className="relative z-10 mx-auto -mb-[7vw] -mt-[11vw] w-[min(80vw,420px)] md:-mb-[min(9vw,10vh)] md:-mt-[min(14vw,16vh)] md:w-[min(54vw,600px)]">
          <motion.div style={{ y: yHamburguesa, rotate: rotHamburguesa }}>
            <motion.div
              initial={ini({ y: '-120vh', rotate: -12 })}
              animate={{ y: 0, rotate: 0 }}
              transition={{ delay: CAIDA, type: 'spring', stiffness: 160, damping: 17, mass: 1.1 }}
            >
              <motion.div
                className="relative origin-bottom"
                initial={ini({ scaleY: 1, scaleX: 1 })}
                animate={{ scaleY: [1, 0.9, 1.03, 1], scaleX: [1, 1.06, 0.99, 1] }}
                transition={{ delay: ATERRIZA - 0.08, duration: 0.55, times: [0, 0.3, 0.65, 1] }}
              >
                {/* onda del smash al aterrizar */}
                <motion.span
                  aria-hidden
                  className="absolute bottom-[2%] left-1/2 h-[18%] w-[90%] -translate-x-1/2 rounded-[50%] border-2 border-brasa"
                  initial={ini({ opacity: 0, scale: 0.4 })}
                  animate={{ opacity: [0, 0.9, 0], scale: [0.4, 1.5, 1.9] }}
                  transition={{ delay: ATERRIZA - 0.05, duration: 0.9, ease: 'easeOut' }}
                />
                <img
                  src="/img/hero-burger-1200.webp"
                  srcSet="/img/hero-burger-640.webp 640w, /img/hero-burger-1200.webp 1021w"
                  sizes="(max-width: 768px) 86vw, 600px"
                  width={1021}
                  height={927}
                  alt="Hamburguesa doble smash con cheddar derretido, tocineta, lechuga, cebolla morada y pepinillos en pan brioche"
                  fetchPriority="high"
                  className="relative h-auto w-full drop-shadow-[0_50px_60px_rgba(0,0,0,0.7)]"
                />
                {CALLOUTS.map((c, i) => (
                  <Callout key={c.txt} c={c} i={i} />
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div style={{ y: yTitulo }} className="display relative z-20 text-center">
          <Letras texto="sin miedo" delay={0.3} className="text-[23vw] text-brasa md:text-[min(16vw,19vh)]" />
        </motion.div>

        <motion.div
          className="relative z-20 mx-auto mt-10 flex max-w-xl flex-col items-center gap-7 text-center md:mt-14"
          initial={ini({ opacity: 0, y: 20 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: ATERRIZA + 0.6, duration: 0.7 }}
        >
          <p className="max-w-md text-[17px] leading-relaxed text-white/75 md:text-lg">
            Carne 100% res aplastada en la plancha bien caliente. Bordes crocantes, centro bien jugoso. Pa' que el antojo no espere.
          </p>
          <button
            onClick={() => irA('menu')}
            className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/80 transition-colors hover:text-white"
          >
            Ver la carta
            <span className="grid size-11 place-items-center rounded-full border border-white/20 transition-all group-hover:translate-y-1 group-hover:border-brasa group-hover:bg-brasa">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1v12m0 0L2 8m5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
