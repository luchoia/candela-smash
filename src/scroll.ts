import Lenis from 'lenis'

let lenis: Lenis | null = null

export function iniciarScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({ autoRaf: true, lerp: 0.09 })
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

export function irA(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -84, duration: 1.4 })
  else el.scrollIntoView()
}
