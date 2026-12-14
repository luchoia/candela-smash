import { AnimatePresence, motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CATEGORIAS, SEDES, pesos, type Producto } from './datos'
import { irA } from './scroll'

const suave = [0.2, 0.9, 0.2, 1] as const

export function Revelar({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: suave }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Íconos ---------- */
const Flecha = ({ className = '' }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8h12m0 0L9 3m5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
const Mas = () => <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
const Check = () => <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="m1.5 6.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
const Estrella = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" /></svg>
const Instagram = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
const TikTok = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2c.3 2.4 1.7 4 4.2 4.2v3.2c-1.5.1-2.9-.4-4.2-1.2v6.6c0 4.4-4.2 7.4-8.4 5.8-2.9-1.1-4.4-4.4-3.4-7.4.9-2.7 3.6-4.4 6.4-4v3.4c-1.5-.4-3.2.5-3.5 2.1-.3 1.4.6 2.8 2 3.1 1.6.3 3.1-.9 3.1-2.6V2z" /></svg>
const WhatsApp = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2m0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2m4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.3-.2-.5-.3" /></svg>
const Moto = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="5.5" cy="17" r="3" /><circle cx="18.5" cy="17" r="3" /><path d="M8.5 17h6l3-7h-4l-1.5 3.5H7M14 6h3l1.5 4" /></svg>

/* ---------- Nav ---------- */
const LINKS = [
  ['Menú', 'menu'],
  ['Nuestra receta', 'receta'],
  ['Sedes', 'sedes'],
  ['Eventos', 'eventos'],
] as const

export function Nav({ carrito }: { carrito: number }) {
  const [solido, setSolido] = useState(false)
  const [abierto, setAbierto] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => setSolido(v > 40))
  useEffect(() => {
    document.documentElement.style.overflow = abierto ? 'hidden' : ''
  }, [abierto])
  const ir = (id: string) => {
    setAbierto(false)
    irA(id)
  }
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${solido ? 'bg-negro/95 py-3 shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl' : 'py-5'}`}>
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-8">
          <a href="#inicio" onClick={(e) => { e.preventDefault(); ir('inicio') }} aria-label="Candela Smash Burgers, inicio" className="relative z-50">
            <img src="/logo-candela.svg" alt="Candela Smash Burgers" width={417} height={120} className="h-9 w-auto md:h-10" />
          </a>
          <ul className="hidden items-center gap-9 md:flex">
            {LINKS.map(([t, id]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => { e.preventDefault(); ir(id) }} className="group relative py-2 text-[15px] font-medium text-white/75 transition-colors hover:text-white">
                  {t}
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brasa transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <div className="relative z-50 flex items-center gap-2">
            <button onClick={() => ir('menu')} className="group relative inline-flex h-11 items-center gap-2 rounded-full bg-white pl-5 pr-2 text-[15px] font-semibold text-negro transition-transform hover:scale-[1.03] active:scale-95">
              Pedir ya
              <span className="grid size-7 place-items-center rounded-full bg-brasa text-white transition-transform duration-300 group-hover:rotate-[-45deg]">
                <Flecha className="size-3.5" />
              </span>
              <AnimatePresence>
                {carrito > 0 && (
                  <motion.span
                    key={carrito}
                    className="num absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-brasa text-[11px] font-bold text-white ring-2 ring-negro"
                    initial={{ scale: 0.4 }}
                    animate={{ scale: [1.5, 1] }}
                    exit={{ scale: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    {carrito}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button onClick={() => setAbierto(!abierto)} aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto} className="grid size-11 place-items-center rounded-full border border-white/20 md:hidden">
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-white transition-transform duration-300 ${abierto ? 'translate-y-[5px] rotate-45' : ''}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 w-5 rounded bg-white transition-transform duration-300 ${abierto ? '-translate-y-[5px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {abierto && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-negro px-5 pb-10 pt-28 text-white md:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
          >
            <ul className="space-y-2">
              {LINKS.map(([t, id], i) => (
                <motion.li key={id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.07 }}>
                  <a href={`#${id}`} onClick={(e) => { e.preventDefault(); ir(id) }} className="display flex items-center justify-between border-b border-white/10 py-4 text-5xl">
                    {t}
                    <Flecha className="size-6 text-brasa" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center justify-between text-white/60">
              <span className="text-sm">Medellín y Bogotá</span>
              <div className="flex gap-4"><Instagram /><TikTok /><WhatsApp /></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* ---------- Franja de pedido ---------- */
const AVATARES = [1, 2, 3, 4]

export function Pedido() {
  return (
    <section className="relative z-10 -mt-16 bg-white px-5 md:-mt-20 md:rounded-t-[48px] md:px-8">
      {/* Curva que sube al centro: ahí vive el botón de pedir */}
      <svg aria-hidden viewBox="0 0 600 90" preserveAspectRatio="none" className="absolute bottom-full left-1/2 -mb-px h-16 w-full max-w-[440px] -translate-x-1/2 fill-white md:h-[88px] md:max-w-none md:w-[600px] xl:w-[calc((min(100%_-_64px,1376px)_-_32px)_*_0.365_+_16px)]">
        <path d="M0 90 C70 90 95 0 175 0 L425 0 C505 0 530 90 600 90 Z" />
      </svg>
      <div className="mx-auto grid max-w-[1376px] gap-4 xl:grid-cols-[1fr_1.15fr_1fr] xl:items-start">
        <Revelar className="xl:-mt-14">
          <button onClick={() => irA('menu')} className="group flex h-full w-full items-center gap-4 rounded-[28px] bg-hueso p-3 pr-5 text-left transition-colors hover:bg-[#ece7e2]">
            <span className="relative size-24 shrink-0 overflow-hidden rounded-[20px] bg-negro">
              <img src="/img/m-clasica-420.webp" alt="" width={420} height={420} loading="lazy" className="size-full scale-125 object-cover transition-transform duration-700 group-hover:scale-[1.38]" />
            </span>
            <span className="flex-1">
              <span className="display block text-[34px] leading-[0.9]">Arma tu pedido</span>
              <span className="mt-1.5 block text-sm leading-snug text-negro/60">Escoge carne, queso y extras. Lo armamos al momento.</span>
            </span>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-negro/15 transition-all group-hover:border-negro group-hover:bg-negro group-hover:text-white">
              <Flecha />
            </span>
          </button>
        </Revelar>

        <Revelar delay={0.08} className="order-first -mt-12 flex flex-col items-center gap-5 pb-4 text-center md:-mt-16 xl:order-none">
          <a
            href="https://wa.me/?text=Hola%20Candela%2C%20quiero%20pedir%20a%20domicilio"
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex h-16 items-center gap-4 overflow-hidden rounded-full bg-negro pl-8 pr-2.5 text-lg font-semibold text-white shadow-[0_20px_40px_-12px_rgba(255,91,20,0.55)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="absolute inset-0 -translate-x-full bg-brasa transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <Moto />
            <span className="relative">Pedir a domicilio</span>
            <span className="relative grid size-11 place-items-center rounded-full bg-brasa transition-colors duration-500 group-hover:bg-negro">
              <Flecha />
            </span>
          </a>
          <p className="max-w-xs text-[17px] font-semibold leading-snug text-negro">Smash de verdad pa'l antojo serio. Te llega calientica en Medellín y Bogotá.</p>
        </Revelar>

        <Revelar delay={0.16} className="xl:-mt-14">
          <div className="relative flex h-full items-center justify-between gap-4 overflow-hidden rounded-[28px] bg-carbon p-5 pl-6 text-white ring-1 ring-white/10">
            <div aria-hidden className="absolute -right-10 -top-16 size-48 rounded-full bg-brasa/30 blur-3xl" />
            <div className="relative">
              <p className="display num whitespace-nowrap text-[46px] leading-[0.85] text-brasa md:text-[54px]">+85 mil</p>
              <p className="mt-1 text-sm text-white/70">antojos resueltos</p>
            </div>
            <div className="relative flex flex-col items-end gap-2">
              <div className="flex -space-x-3">
                {AVATARES.map((a, i) => (
                  <motion.img
                    key={a}
                    src={`/img/avatar-${a}.webp`}
                    alt=""
                    width={128}
                    height={128}
                    loading="lazy"
                    className="size-11 rounded-full object-cover ring-[3px] ring-negro"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    whileHover={{ y: -4 }}
                  />
                ))}
              </div>
              <p className="flex items-center gap-1 text-[13px] text-white/80">
                <span className="flex text-brasa"><Estrella /><Estrella /><Estrella /><Estrella /><Estrella /></span>
                <span className="num font-semibold">4,9</span>
              </p>
            </div>
          </div>
        </Revelar>
      </div>
    </section>
  )
}

/* ---------- Menú ---------- */
function Tarjeta({ p, alAgregar }: { p: Producto; alAgregar: () => void }) {
  const [listo, setListo] = useState(false)
  useEffect(() => {
    if (!listo) return
    const t = setTimeout(() => setListo(false), 1600)
    return () => clearTimeout(t)
  }, [listo])
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[32px] bg-black text-white transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_40px_60px_-24px_rgba(255,91,20,0.55)]">
      <div className="relative aspect-[5/4] overflow-hidden">
        <div aria-hidden className="absolute inset-x-10 bottom-0 top-1/3 rounded-full bg-brasa/0 blur-3xl transition-colors duration-700 group-hover:bg-brasa/25" />
        <img
          src={`/img/${p.img}-720.webp`}
          srcSet={`/img/${p.img}-420.webp 420w, /img/${p.img}-720.webp 720w`}
          sizes="(max-width: 768px) 90vw, 420px"
          alt={p.nombre}
          width={720}
          height={720}
          loading="lazy"
          className="relative size-full scale-[1.12] object-cover transition-transform duration-700 ease-out group-hover:-rotate-2 group-hover:scale-[1.2]"
        />
        {p.tag && <span className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">{p.tag}</span>}
        <button
          onClick={() => {
            if (!listo) alAgregar()
            setListo(true)
          }}
          aria-label={`Agregar ${p.nombre} al pedido`}
          className={`absolute right-4 top-4 inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-all duration-300 hover:scale-105 active:scale-95 ${listo ? 'bg-white text-negro' : 'bg-brasa text-white hover:bg-fuego'}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={String(listo)} className="inline-flex items-center gap-1.5" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
              {listo ? <><Check /> Agregada</> : <><Mas /> Agregar</>}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-6 pb-6 pt-1 md:px-4 lg:px-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="display text-[34px] leading-[0.9] md:text-[28px] lg:text-[34px]">{p.nombre}</h3>
          <span className="num shrink-0 text-lg font-semibold text-brasa">{pesos(p.precio)}</span>
        </div>
        <p className="text-[15px] leading-snug text-white/60">{p.desc}</p>
      </div>
    </article>
  )
}

export function Menu({ alAgregar }: { alAgregar: () => void }) {
  const [tab, setTab] = useState(CATEGORIAS[0].id)
  const cat = CATEGORIAS.find((c) => c.id === tab)!
  return (
    <section id="menu" className="scroll-mt-20 bg-white px-5 pb-16 pt-20 md:px-8 md:pb-20 md:pt-28">
      <div className="mx-auto max-w-[1376px]">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <Revelar>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brasa">La carta</p>
            <h2 className="display text-[22vw] leading-[0.8] md:text-[148px]">¿Qué se <span className="text-brasa">antoja</span>?</h2>
          </Revelar>
          <Revelar delay={0.1}>
            <div role="tablist" aria-label="Categorías del menú" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:w-max md:rounded-full md:bg-hueso md:p-1.5">
              {CATEGORIAS.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={tab === c.id}
                  onClick={() => setTab(c.id)}
                  className={`relative shrink-0 rounded-full px-5 py-3 text-[15px] font-semibold transition-colors duration-300 ${tab === c.id ? 'text-white' : 'bg-hueso text-negro/70 hover:text-negro md:bg-transparent'}`}
                >
                  {tab === c.id && <motion.span layoutId="tab-activa" className="absolute inset-0 rounded-full bg-negro" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative">{c.nombre}</span>
                </button>
              ))}
            </div>
          </Revelar>
        </div>

        <div className="mt-12 md:mt-16">
          <AnimatePresence mode="wait">
            <motion.div key={tab} role="tabpanel" className="grid gap-5 md:grid-cols-3 md:gap-4 lg:gap-5">
              {cat.productos.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 40, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.18, delay: i * 0.03 } }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: suave }}
                >
                  <Tarjeta p={p} alAgregar={alAgregar} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------- Marquesina ---------- */
const FRASES = ['Bien jugosa', 'Pa\' llevar', 'Domicilio', 'Smash sin miedo', 'Queso que chorrea', 'Hecha al momento']

const Llama = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 100 120" aria-hidden><path d="M50 3C59 22 85 37 85 73C85 99 69 117 50 117C31 117 15 99 15 73C15 57 23 45 34 37C33 49 37 57 44 59C40 39 44 19 50 3Z" fill="currentColor" /></svg>
)

export function Marquesina() {
  const fila = (inv: boolean, color: string) => (
    <div className={`flex w-max ${inv ? 'correr correr-inv' : 'correr'}`}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
          {FRASES.map((f) => (
            <span key={f} className={`display flex items-center gap-8 pr-8 text-[64px] md:text-[96px] ${color}`}>
              {f}
              <Llama className="h-[0.5em] w-auto text-current opacity-80" />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
  return (
    <section aria-label="Lo que nos hace Candela" className="relative overflow-hidden bg-white py-14 md:py-20">
      <div className="-rotate-2 bg-brasa py-3 md:py-4">{fila(false, 'text-negro')}</div>
      <div className="-mt-2 rotate-1 bg-negro py-3 md:py-4">{fila(true, 'text-white')}</div>
    </section>
  )
}

/* ---------- Calidad: cero atajos ---------- */
const Res = () => <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9c-2 0-4-2-4-4 2 0 4 1 5 2M26 9c2 0 4-2 4-4-2 0-4 1-5 2M8 8h16l-1 9c-.3 3-1 5-3 7h-8c-2-2-2.7-4-3-7z" /><circle cx="13" cy="14" r="1" fill="currentColor" /><circle cx="19" cy="14" r="1" fill="currentColor" /><path d="M13 21h6" /></svg>
const Pan = () => <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 18c0-7 5.5-11 12-11s12 4 12 11z" /><path d="M4 22h24M6 26h20" /><path d="M11 12l.5 1M16 10.5v1M21 12l-.5 1" /></svg>
const Salsa = () => <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 3h6v4l3 4v15a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V11l3-4z" /><path d="M10 16h12" /><path d="M16 20c-1.5 1.5-1.5 3 0 4" /></svg>

const PILARES = [
  { icono: <Res />, t: 'Carne 100% natural', d: 'Res colombiana sin rellenos, molida cada mañana y madurada en frío.' },
  { icono: <Pan />, t: 'Pan horneado a diario', d: 'Brioche de mantequilla que sale del horno el mismo día. Nunca congelado.' },
  { icono: <Salsa />, t: 'Salsa secreta de la casa', d: 'Chipotle, ajo asado y un toque que no contamos. Ni que nos rueguen.' },
]

/* Tarjeta blanca con canto negro: se inclina con el mouse y el ícono sale hacia adelante */
function Pilar({ p, i }: { p: (typeof PILARES)[number]; i: number }) {
  const quieto = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 220, damping: 18 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 220, damping: 18 })
  const mover = (e: React.PointerEvent<HTMLDivElement>) => {
    if (quieto) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const soltar = () => { mx.set(0); my.set(0) }
  return (
    <motion.li
      className={`group relative ${['', 'lg:ml-8', 'lg:ml-16'][i]}`}
      initial={{ opacity: 0, y: 40, rotateX: -25 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ delay: 0.15 + i * 0.12, duration: 0.8, ease: suave }}
    >
      <motion.div
        onPointerMove={mover}
        onPointerLeave={soltar}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative flex items-center gap-5 rounded-[26px] border-2 border-negro bg-white p-4 pr-6 shadow-[0_8px_0_#0b0908,0_26px_40px_-12px_rgba(11,9,8,0.55)] transition-[box-shadow,translate] duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_0_#0b0908,0_36px_50px_-14px_rgba(11,9,8,0.6)]"
      >
        <span
          style={{ transform: 'translateZ(46px)' }}
          className="relative grid size-16 shrink-0 place-items-center rounded-[18px] bg-gradient-to-br from-fuego to-brasa text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.45),0_6px_0_#b83a06,0_14px_22px_-6px_rgba(255,91,20,0.7)]"
        >
          {p.icono}
        </span>
        <span style={{ transform: 'translateZ(24px)' }} className="relative flex-1 sm:pr-10">
          <span className="block text-[18px] font-bold leading-tight text-negro">{p.t}</span>
          <span className="mt-1 block text-sm leading-snug text-negro/60">{p.d}</span>
        </span>
        <span aria-hidden style={{ transform: 'translateZ(12px)' }} className="display num absolute right-4 top-1/2 hidden sm:block -translate-y-1/2 text-[52px] leading-none text-negro/[0.08]">0{i + 1}</span>
      </motion.div>
    </motion.li>
  )
}

/* Sello que gira sobre la foto */
function Sello() {
  return (
    <div aria-hidden className="absolute right-4 top-4 size-28 md:right-6 md:top-6 md:size-36">
      <svg viewBox="0 0 100 100" className="girar absolute inset-0 size-full">
        <defs><path id="circulo-sello" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" /></defs>
        <circle cx="50" cy="50" r="49" fill="#fff" />
        <text className="fill-negro text-[9px] font-bold uppercase ">
          <textPath href="#circulo-sello" textLength="228" lengthAdjust="spacing">Res colombiana · Plancha a 230 °C · Cero atajos ·</textPath>
        </text>
      </svg>
      <div className="absolute inset-[29%] grid place-items-center rounded-full bg-brasa text-white"><Llama className="h-1/2 w-auto" /></div>
    </div>
  )
}

export function Calidad() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section id="receta" className="scroll-mt-20 bg-white px-3 py-20 md:px-8 md:py-28">
      <Revelar className="mx-auto max-w-[1376px]">
        <div ref={ref} className="grid overflow-hidden rounded-[36px] bg-brasa md:rounded-[56px] lg:grid-cols-[1.05fr_1fr]">
          <div className="relative m-3 min-h-[340px] overflow-hidden rounded-[28px] md:m-4 md:min-h-[560px] md:rounded-[44px]">
            <motion.img
              src="/img/calidad-1400.webp"
              srcSet="/img/calidad-800.webp 800w, /img/calidad-1400.webp 1400w"
              sizes="(max-width: 1024px) 95vw, 700px"
              alt="Carnes aplastándose en la plancha caliente y panes brioche dorándose al lado"
              width={1400}
              height={1050}
              loading="lazy"
              style={{ y }}
              className="absolute inset-0 size-full scale-[1.18] object-cover"
            />
            <Sello />
            <span className="absolute bottom-5 left-5 rounded-full bg-negro/70 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">Plancha a 230 °C, todos los días</span>
          </div>
          <div className="flex flex-col justify-center px-6 pb-10 pt-6 text-negro md:px-12 md:py-14">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-negro/70">Nuestra receta</p>
            <h2 className="display text-[22vw] leading-[0.8] md:text-[128px]">Cero<br />atajos.</h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-negro/80">
              Una bola de carne, una plancha que quema y una espátula pesada. Aplastamos fuerte para que se forme esa costra crocante que sabe a gloria. Así de simple, así de serio.
            </p>
            <ul className="mt-10 space-y-5 [perspective:1200px]">
              {PILARES.map((p, i) => <Pilar key={p.t} p={p} i={i} />)}
            </ul>
          </div>
        </div>
      </Revelar>
    </section>
  )
}

/* ---------- Combo ---------- */
export function Combo() {
  return (
    <section className="bg-white px-3 pb-20 md:px-8 md:pb-28">
      <Revelar className="mx-auto max-w-[1376px]">
        <div className="relative grid overflow-hidden rounded-[36px] bg-[#0e0a08] text-white md:rounded-[56px] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative z-10 flex flex-col justify-center px-6 pb-4 pt-12 md:px-14 md:py-16">
            <span className="mb-6 inline-flex w-max items-center gap-2 rounded-full bg-brasa px-4 py-1.5 text-sm font-semibold"><Llama className="h-3.5 w-auto" /> Combo de la casa</span>
            <h2 className="display text-[20vw] leading-[0.8] md:text-[120px]">Combo<br /><span className="text-brasa">Candela</span></h2>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-white/70">La Candela, papitas criollas y limonada de coco. Todo empacado y caliente pa' llevar.</p>
            <div className="mt-8 flex flex-wrap items-end gap-x-5 gap-y-2">
              <p className="display num text-[88px] leading-[0.8] md:text-[104px]">$38.000</p>
              <p className="pb-2 text-sm text-white/55">Te ahorras <span className="num font-semibold text-white">$12.000</span></p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => irA('sedes')} className="group inline-flex h-14 items-center gap-3 rounded-full bg-white pl-7 pr-2 font-semibold text-negro transition-transform hover:scale-[1.03] active:scale-95">
                Pedir para recoger
                <span className="grid size-10 place-items-center rounded-full bg-negro text-white transition-transform duration-300 group-hover:translate-x-1"><Flecha /></span>
              </button>
            </div>
          </div>
          <div className="relative min-h-[300px] md:min-h-[520px]">
            <div className="absolute inset-0 lg:-left-[18%]" style={{ maskImage: 'linear-gradient(to right, transparent, #000 22%)', WebkitMaskImage: 'linear-gradient(to right, transparent, #000 22%)' }}>
              <motion.div
                className="relative h-full w-full"
                initial={{ scale: 1.12 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.4, ease: suave }}
              >
                <img
                  src="/img/combo-1600.webp"
                  srcSet="/img/combo-900.webp 900w, /img/combo-1600.webp 1600w"
                  sizes="(max-width: 1024px) 100vw, 900px"
                  alt="Bolsa kraft de Candela con una hamburguesa y un cono de papas fritas"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                />
                {/* logo impreso en la bolsa: la bolsa ocupa ~33% a 67% del ancho de la foto */}
                <BolsaLogo />
              </motion.div>
            </div>
          </div>
        </div>
      </Revelar>
    </section>
  )
}

function BolsaLogo() {
  return <img src="/logo-bolsa.svg" alt="" width={300} height={300} className="absolute mix-blend-multiply" style={{ left: '50.5%', top: '38%', width: '13%', translate: '-50% -50%', opacity: 0.9 }} />
}

/* ---------- Eventos ---------- */
export function Eventos() {
  return (
    <section id="eventos" className="scroll-mt-20 bg-white px-5 pb-24 md:px-8 md:pb-32">
      <Revelar className="mx-auto flex max-w-[1376px] flex-col gap-8 rounded-[36px] border border-negro/10 p-7 md:rounded-[48px] md:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brasa">Eventos</p>
          <h2 className="display text-[15vw] leading-[0.82] md:text-[84px]">Llevamos la plancha<br />a su parche</h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-negro/65">Cumpleaños, oficina, matrimonio o el partido con los amigos. Montamos la plancha y smasheamos ahí mismo, desde 30 personas.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {['Cumpleaños', 'Empresas', 'Matrimonios', 'Partidos'].map((t) => (
              <li key={t} className="rounded-full border border-negro/10 px-4 py-2 text-sm font-medium transition-colors hover:border-brasa hover:bg-brasa hover:text-white">{t}</li>
            ))}
          </ul>
        </div>
        <a href="https://wa.me/?text=Hola%20Candela%2C%20quiero%20cotizar%20un%20evento" target="_blank" rel="noreferrer" className="group inline-flex h-14 shrink-0 items-center gap-3 self-start whitespace-nowrap rounded-full bg-negro pl-6 pr-2 text-base md:h-16 md:pl-7 md:pr-2.5 md:text-lg font-semibold text-white transition-colors hover:bg-brasa lg:self-center">
          <WhatsApp />
          Cotizar por WhatsApp
          <span className="grid size-11 place-items-center rounded-full bg-white/10 transition-transform duration-300 group-hover:rotate-[-45deg]"><Flecha /></span>
        </a>
      </Revelar>
    </section>
  )
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer id="sedes" className="relative overflow-hidden bg-negro px-5 pt-20 text-white md:px-8 md:pt-28">
      <div className="mx-auto max-w-[1376px]">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-14 md:flex-row md:items-end">
          <div>
            <img src="/logo-candela.svg" alt="Candela Smash Burgers" width={417} height={120} loading="lazy" className="h-14 w-auto md:h-16" />
            <p className="mt-5 max-w-sm text-white/60">Smash burgers hechas al momento en Medellín y Bogotá. Domicilio, pa' llevar o en la barra.</p>
          </div>
          <div className="flex gap-3">
            {[
              ['Instagram', <Instagram key="i" />],
              ['TikTok', <TikTok key="t" />],
              ['WhatsApp', <WhatsApp key="w" />],
            ].map(([n, ic]) => (
              <a key={n as string} href="#" aria-label={n as string} className="grid size-12 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:-translate-y-1 hover:border-brasa hover:bg-brasa hover:text-white">
                {ic}
              </a>
            ))}
          </div>
        </div>

        <h2 className="mt-14 text-sm font-semibold uppercase tracking-[0.2em] text-brasa">Sedes</h2>
        <div className="mt-6 grid gap-px overflow-hidden rounded-[28px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {SEDES.map((s) => (
            <div key={s.barrio} className="group bg-negro p-6 transition-colors hover:bg-carbon">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">{s.ciudad}</p>
              <p className="display mt-2 text-[44px] leading-none transition-colors group-hover:text-brasa">{s.barrio}</p>
              <p className="mt-3 text-[15px] text-white/80">{s.dir}</p>
              <ul className="mt-4 space-y-1 text-sm text-white/50">
                {s.horas.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {LINKS.map(([t, id]) => (
              <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); irA(id) }} className="transition-colors hover:text-white">{t}</a></li>
            ))}
            <li><a href="#" className="transition-colors hover:text-white">Trabaja con nosotros</a></li>
            <li><a href="#" className="transition-colors hover:text-white">Términos y privacidad</a></li>
          </ul>
          <p>© 2026 Candela Smash Burgers. Hecho en Colombia con hambre.</p>
        </div>
      </div>
      <p aria-hidden className="display hueco pointer-events-none mt-10 select-none whitespace-nowrap text-center text-[26vw] leading-[0.72] text-white/25">Candela</p>
    </footer>
  )
}
