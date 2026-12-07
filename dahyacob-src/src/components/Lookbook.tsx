import { cop, products } from '../data/products'
import Reveal from './Reveal'

const base = import.meta.env.BASE_URL

// Lookbook editorial: cada foto lleva al producto. Para cambiar los looks, edita estos ids.
const COLUMNS: { id: string; ratio: string; offset?: string }[][] = [
  [
    { id: 'mocasines-150-d2', ratio: 'aspect-[3/4]' },
    { id: 'mocasines-145a-d4', ratio: 'aspect-[4/5]' },
  ],
  [
    { id: 'tenis-plataforma-160-d6', ratio: 'aspect-[4/5]', offset: 'md:mt-16' },
    { id: 'tacon-mono-cafe', ratio: 'aspect-[3/4]' },
  ],
  [
    { id: 'mocasines-145a-d9', ratio: 'aspect-[3/4]' },
    { id: 'tenis-deportivos-160b-d6', ratio: 'aspect-[4/5]' },
  ],
]

export default function Lookbook() {
  return (
    <section id="lookbook" aria-labelledby="lb-t" className="bg-pearl py-20 lg:py-28">
      <Reveal className="mx-auto max-w-2xl px-5 text-center">
        <p className="font-script text-4xl text-gold">Inspírate</p>
        <h2 id="lb-t" className="mt-1 font-serif text-4xl font-bold uppercase leading-tight lg:text-5xl">Así se ve Dahyacob</h2>
        <p className="mt-4 text-base font-light leading-7">Looks reales con nuestros zapatos. Toca cualquiera para verlo y pedirlo.</p>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-[1224px] gap-4 px-5 md:grid-cols-3 lg:gap-6 lg:px-0">
        {COLUMNS.map((col, c) => (
          <div key={c} className="flex flex-col gap-4 lg:gap-6">
            {col.map((t, i) => {
              const p = products.find((x) => x.id === t.id)
              if (!p) return null
              return (
                <Reveal key={t.id} delay={(c + i) * 100} className={i === 0 ? t.offset ?? '' : ''}>
                  <a href={`#/p/${p.id}`} className={`group relative block overflow-hidden bg-[#f5f5f5] ${t.ratio}`} aria-label={`${p.nombre}, ${cop(p.precio)}`}>
                    <img src={base + p.fotos[0]} alt={p.nombre} loading="lazy" className="h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/55 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                      <div>
                        <p className="label leading-4">{p.nombre}</p>
                        <p className="mt-1 text-sm font-light">{p.precio > 0 ? cop(p.precio) : 'Consultar precio'}</p>
                      </div>
                      <span className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink transition-colors group-hover:bg-gold group-hover:text-white">Ver</span>
                    </div>
                  </a>
                </Reveal>
              )
            })}
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <a href="#/tienda" className="btn inline-block">Ver toda la tienda</a>
      </div>
    </section>
  )
}
