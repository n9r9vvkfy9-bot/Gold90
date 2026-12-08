import { useEffect } from 'react'
import AnnouncementBar from './components/AnnouncementBar'
import CartDrawer from './components/CartDrawer'
import TiendaFisica from './components/TiendaFisica'
import Destacados from './components/Destacados'
import Quiz from './components/Quiz'
import QuizBanner from './components/QuizBanner'
import Envios from './components/Envios'
import PromoBanner from './components/PromoBanner'
import BenefitsBar from './components/BenefitsBar'
import ProductCarousel from './components/ProductCarousel'
import CategoryPage from './components/CategoryPage'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductDetail from './components/ProductDetail'
import ProductGrid from './components/ProductGrid'
import FilteredGrid from './components/FilteredGrid'
import WhatsAppFloat from './components/WhatsAppFloat'
import { categories, estilos, products, type Category, type Estilo } from './data/products'
import Santander from './components/Santander'
import { useStore, useRoute } from './store'


function HomeContent() {
  const byCat = (c: Category) => products.filter((p) => p.categoria === c)
  const zapatos = products.filter((p) => p.categoria !== 'Bolsos' && p.categoria !== 'Correas')
  const nuevos = zapatos.slice(0, 12)
  const popular = [...zapatos.slice(12), ...zapatos.slice(0, 12)].slice(0, 12)
  return (
    <>
      <Hero />
      <QuizBanner />
      <div id="catalogo" className="scroll-mt-20" />
      <Destacados />
      <ProductCarousel kicker="Lo más nuevo" title="Nuevos diseños" items={nuevos} />
      <ProductCarousel kicker="Las favoritas" title="Más vendidos" items={popular} outline />
      <ProductCarousel kicker="Complementa tu look" title="Bolsos y accesorios" items={[...byCat('Bolsos'), ...byCat('Correas')].slice(0, 10)} outline to="#/c/Bolsos" />
      <PromoBanner />
      <TiendaFisica />
      <Santander />
      <BenefitsBar />
    </>
  )
}

function Page({ route }: { route: string }) {
  const { favs } = useStore()
  const [, kind, a, b] = route.split('/')
  if (kind === 'ir') return <HomeContent />
  if (kind === 'c' && a in categories) return <CategoryPage cat={a as Category} sub={b} />
  if (kind === 'p') return <ProductDetail id={a} />
  if (kind === 'buscar') {
    const q = a.toLowerCase()
    return <ProductGrid title={`Resultados para “${a}”`} items={products.filter((p) => `${p.nombre} ${p.subcategoria} ${p.categoria}`.toLowerCase().includes(q))} />
  }
  if (kind === 'sin-precio') {
    const sin = products.filter((p) => p.precio === 0)
    return (
      <div>
        <div className="bg-ink px-5 py-8 text-center text-white">
          <p className="label">Página interna (no está en el menú)</p>
          <h1 className="mt-2 font-serif text-3xl font-bold uppercase">Modelos sin precio: {sin.length}</h1>
          <p className="mt-2 text-sm font-light text-white/80">Cuando tengas el precio de cada uno, pásalo y se activa el carrito.</p>
        </div>
        <ProductGrid items={sin} />
      </div>
    )
  }
  if (kind === 'quiz') return <Quiz />
  if (kind === 'envios') return <Envios />
  if (kind === 'tienda') return <FilteredGrid title="Toda la tienda" items={products} />
  if (kind === 'estilo' && a in estilos) return <FilteredGrid key={a} title={estilos[a as Estilo].titulo} items={products.filter((p) => p.estilos?.includes(a as Estilo))} />
  if (kind === 'favoritos') return <ProductGrid title="Tus favoritos" items={products.filter((p) => favs.includes(p.id))} />
  return <HomeContent />
}

export default function App() {
  const route = useRoute()
  useEffect(() => {
    const m = route.match(/^\/ir\/(.+)$/)
    if (m) setTimeout(() => document.getElementById(m[1])?.scrollIntoView({ behavior: 'smooth' }), 150)
  }, [route])
  return (
    <>
      <div className="clouds" aria-hidden>
        <i /><i /><i />
        {Array.from({ length: 16 }, (_, n) => (
          <span key={n} className="star text-sm" style={{ left: `${(n * 37) % 100}%`, top: `${(n * 53) % 100}%`, animationDelay: `${n * 0.5}s` }}>✦</span>
        ))}
        {Array.from({ length: 8 }, (_, n) => (
          <span key={n} className="petal" style={{ left: `${(n * 13 + 5) % 100}%`, animationDelay: `${-n * 2.5}s`, animationDuration: `${16 + n * 2}s` }} />
        ))}
      </div>
      <AnnouncementBar />
      <Header />
      <main><Page route={route} /></main>
      <Footer />
      <CartDrawer />
      <WhatsAppFloat />
    </>
  )
}
