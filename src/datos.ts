export type Producto = { id: string; nombre: string; precio: number; desc: string; img: string; tag?: string }

export const CATEGORIAS: { id: string; nombre: string; productos: Producto[] }[] = [
  {
    id: 'hamburguesas',
    nombre: 'Hamburguesas',
    productos: [
      { id: 'clasica', nombre: 'La Clásica', precio: 24000, img: 'm-clasica', desc: 'Una carne smash, queso americano, pepinillos, cebolla picadita, kétchup y mostaza.' },
      { id: 'candela', nombre: 'La Candela', precio: 28000, img: 'm-candela', tag: 'La más pedida', desc: 'Doble carne, doble cheddar, tocineta crocante y nuestra salsa chipotle que pica rico.' },
      { id: 'paisa', nombre: 'La Paisa', precio: 31000, img: 'm-paisa', tag: 'Nueva', desc: 'Smash con queso blanco, maduro caramelizado, chicharrón crocante y hogao de la casa.' },
    ],
  },
  {
    id: 'acompanantes',
    nombre: 'Acompañantes',
    productos: [
      { id: 'papas', nombre: 'Papas Candela', precio: 14000, img: 'm-papas', desc: 'Papa en corte grueso con queso fundido, tocineta y sal de ají. Pa\' compartir, si quiere.' },
      { id: 'criollas', nombre: 'Papitas criollas', precio: 12000, img: 'm-criollas', desc: 'Criollitas fritas, doraditas por fuera y cremosas por dentro, con sal de limón.' },
      { id: 'yuquitas', nombre: 'Yuquitas', precio: 12000, img: 'm-yuquitas', desc: 'Yuca crocante en bastones con suero costeño pa\' untar sin pena.' },
    ],
  },
  {
    id: 'bebidas',
    nombre: 'Bebidas',
    productos: [
      { id: 'limonada', nombre: 'Limonada de coco', precio: 10000, img: 'm-limonada', tag: 'Favorita', desc: 'Cremosa, bien fría y con el punto justo de limón. La pareja ideal de la Candela.' },
      { id: 'malteada', nombre: 'Malteada arequipe', precio: 14000, img: 'm-malteada', desc: 'Helado de vainilla, arequipe y crema batida. Postre y bebida en un solo vaso.' },
      { id: 'maracuya', nombre: 'Jugo de maracuyá', precio: 8000, img: 'm-maracuya', desc: 'Fruta fresca, en agua o en leche. Ácido, dulce y bien colombiano.' },
    ],
  },
  {
    id: 'postres',
    nombre: 'Postres',
    productos: [
      { id: 'brownie', nombre: 'Brownie con helado', precio: 13000, img: 'm-brownie', desc: 'Brownie tibio y melcochudo, bola de vainilla y salsa de chocolate encima.' },
      { id: 'cheesecake', nombre: 'Cheesecake de maracuyá', precio: 14000, img: 'm-cheesecake', desc: 'Base de galleta, queso crema suavecito y cubierta de maracuyá con semillas.' },
      { id: 'obleas', nombre: 'Oblea con arequipe', precio: 7000, img: 'm-obleas', desc: 'La de toda la vida: dos obleas crocantes y arequipe hasta que se salga.' },
    ],
  },
]

export const SEDES = [
  { ciudad: 'Medellín', barrio: 'Laureles', dir: 'Circular 4 #73-32', horas: ['Lun a jue: 12 m. a 10 p. m.', 'Vie y sáb: 12 m. a 11:30 p. m.', 'Dom y festivos: 12 m. a 9 p. m.'] },
  { ciudad: 'Medellín', barrio: 'El Poblado', dir: 'Cra. 35 #8A-41, Provenza', horas: ['Lun a jue: 12 m. a 10:30 p. m.', 'Vie y sáb: 12 m. a 12 a. m.', 'Dom y festivos: 12 m. a 9 p. m.'] },
  { ciudad: 'Bogotá', barrio: 'Chapinero', dir: 'Cra. 9 #59-31', horas: ['Lun a jue: 12 m. a 10 p. m.', 'Vie y sáb: 12 m. a 11 p. m.', 'Dom y festivos: 12 m. a 8 p. m.'] },
  { ciudad: 'Bogotá', barrio: 'Usaquén', dir: 'Calle 119 #6-12', horas: ['Lun a jue: 12 m. a 10 p. m.', 'Vie y sáb: 12 m. a 11 p. m.', 'Dom y festivos: 12 m. a 9 p. m.'] },
]

export const pesos = (n: number) => '$' + n.toLocaleString('es-CO')
