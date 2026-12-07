import { useState } from 'react'
import { ArrowLeft, Briefcase, Footprints, Heart, Sparkles, Sun } from 'lucide-react'
import { estilos, products, WHATSAPP, type Estilo } from '../data/products'
import { COLOR_GROUPS, PRICE_RANGES, colorsOf } from '../data/helpers'
import ProductGrid from './ProductGrid'

type Use = Estilo | 'todos'
const USES: { k: Use; t: string; d: string; Icon: typeof Sun }[] = [
  { k: 'formal', t: 'Formales', d: 'Para la oficina y ocasiones especiales', Icon: Briefcase },
  { k: 'diario', t: 'De diario', d: 'Combinan con todo, todos los días', Icon: Sun },
  { k: 'comodo', t: 'Cómodos', d: 'Livianos para pasar el día de pie', Icon: Footprints },
  { k: 'todos', t: 'Me gustan todos', d: 'Sorpréndeme', Icon: Heart },
]
const SWATCH: Record<string, string> = {
  Negro: '#1f1a1c', Blanco: '#ffffff', 'Crema y beige': '#e8d8c0', Dorado: '#c9a24a', 'Plata y peltre': '#b9bcc3',
  'Café y camel': '#9b6a3f', 'Rojo y vino': '#a3213a', 'Rosa y fucsia': '#e0629a', Azul: '#2f4f8f', Verde: '#4b6b4a', 'Animal print': 'repeating-radial-gradient(circle at 30% 30%, #2b2326 0 3px, #d6b585 3px 8px)',
}
const shoes = products.filter((p) => p.categoria !== 'Bolsos' && p.categoria !== 'Correas')
const colorOptions = COLOR_GROUPS.map(([n]) => n).filter((n) => shoes.some((p) => colorsOf(p).includes(n)))

const card = 'group flex items-center gap-4 rounded-2xl border border-white/20 bg-white/5 p-5 text-left transition hover:border-gold hover:bg-white/10 focus-visible:border-gold'

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [use, setUse] = useState<Use>()
  const [color, setColor] = useState<string>()
  const [price, setPrice] = useState<number>()

  const reset = () => { setStep(0); setUse(undefined); setColor(undefined); setPrice(undefined) }
  const pick = <T,>(set: (v: T) => void, v: T) => { set(v); setStep((s) => s + 1) }

  // Resultados: uso y precio filtran; el color ordena (los que coinciden primero)
  const base = shoes.filter((p) => (use && use !== 'todos' ? p.estilos?.includes(use) : true) && (price !== undefined ? PRICE_RANGES[price][1](p.precio) : true))
  const match = color ? base.filter((p) => colorsOf(p).includes(color)) : base
  const rest = color ? base.filter((p) => !colorsOf(p).includes(color)) : []
  const results = [...match, ...rest].slice(0, 12)
  const exact = match.length

  const summary = [use && use !== 'todos' ? estilos[use].titulo : null, color, price !== undefined ? PRICE_RANGES[price][0] : null].filter(Boolean).join(' · ')
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`¡Hola Dahyacob! Hice el quiz y busco: ${summary || 'ver opciones'}. ¿Me ayudas a elegir?`)}`

  if (step >= 3)
    return (
      <div>
        <section className="bg-ink px-5 py-14 text-center text-white">
          <p className="font-script text-4xl text-[#f2d98a]">Listo</p>
          <h1 className="mt-1 font-serif text-4xl font-bold uppercase lg:text-5xl">Tus pares ideales</h1>
          <p className="mt-3 text-sm font-light text-white/80">{summary || 'Todos los estilos'}</p>
          <p className="mt-2 text-base">{exact > 0 || !color ? `${results.length} ${results.length === 1 ? 'modelo' : 'modelos'} para ti` : `No hay exactos en ${color.toLowerCase()}, pero mira estas opciones`}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={reset} className="btn !border !border-white !bg-transparent !text-white hover:!bg-white hover:!text-ink">Repetir el quiz</button>
            <a href={wa} target="_blank" rel="noreferrer" className="btn !bg-gold hover:!bg-white hover:!text-ink">Pedir ayuda por WhatsApp</a>
          </div>
        </section>
        {results.length ? <ProductGrid items={results} /> : <p className="py-16 text-center">No encontramos nada con esa combinación. Prueba de nuevo o escríbenos.</p>}
      </div>
    )

  const titles = ['¿Para qué los vas a usar?', '¿Qué color te llama más?', '¿Cuánto quieres invertir?']
  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-gradient-to-br from-[#2b2326] via-[#4a2f3b] to-[#7b4a60] px-5 py-12 text-white lg:py-20" aria-labelledby="qz-t">
      <span aria-hidden className="spark absolute left-[8%] top-12 text-2xl">✦</span>
      <span aria-hidden className="spark absolute bottom-16 right-[10%] text-xl">✦</span>
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          {step > 0 ? <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-sm hover:text-gold"><ArrowLeft size={18} />Atrás</button> : <a href="#/" className="flex items-center gap-2 text-sm hover:text-gold"><ArrowLeft size={18} />Inicio</a>}
          <p className="label">{step + 1} de 3</p>
        </div>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/20" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1}>
          <div className="h-full bg-gold transition-all duration-500" style={{ width: `${((step + 1) / 3) * 100}%` }} />
        </div>
        <div className="mt-12 text-center">
          <p className="flex items-center justify-center gap-2 font-script text-4xl text-[#f2d98a]"><Sparkles size={22} />Encuentra tu par</p>
          <h1 id="qz-t" key={step} className="rise mt-2 font-serif text-3xl font-bold uppercase leading-tight lg:text-5xl">{titles[step]}</h1>
        </div>

        <div key={step} className="rise mt-10 grid gap-3 sm:grid-cols-2">
          {step === 0 && USES.map(({ k, t, d, Icon }) => (
            <button key={k} onClick={() => pick(setUse, k)} className={card}>
              <Icon className="shrink-0 text-gold" size={28} strokeWidth={1.5} />
              <span><span className="label block">{t}</span><span className="mt-1 block text-sm font-light text-white/75">{d}</span></span>
            </button>
          ))}
          {step === 1 && (
            <>
              {colorOptions.map((c) => (
                <button key={c} onClick={() => pick(setColor, c)} className={card}>
                  <span aria-hidden className="h-9 w-9 shrink-0 rounded-full border border-white/50" style={{ background: SWATCH[c] }} />
                  <span className="label">{c}</span>
                </button>
              ))}
              <button onClick={() => pick(setColor, undefined)} className={`${card} sm:col-span-2 justify-center`}><span className="label">Cualquier color</span></button>
            </>
          )}
          {step === 2 && (
            <>
              {PRICE_RANGES.map(([l], i) => <button key={l} onClick={() => pick(setPrice, i)} className={card}><span className="label">{l}</span></button>)}
              <button onClick={() => pick(setPrice, undefined)} className={card}><span className="label">No importa el precio</span></button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
