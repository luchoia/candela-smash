import { MotionConfig } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Hero } from './Hero'
import { Calidad, Combo, Eventos, Footer, Marquesina, Menu, Nav, Pedido } from './Secciones'
import { iniciarScroll } from './scroll'

export default function App() {
  const [carrito, setCarrito] = useState(0)
  useEffect(() => iniciarScroll(), [])
  return (
    <MotionConfig reducedMotion="user">
      <Nav carrito={carrito} />
      <main>
        <Hero />
        <Pedido />
        <Menu alAgregar={() => setCarrito((n) => n + 1)} />
        <Marquesina />
        <Calidad />
        <Combo />
        <Eventos />
      </main>
      <Footer />
    </MotionConfig>
  )
}
