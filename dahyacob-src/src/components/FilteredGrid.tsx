import { useMemo, useState } from 'react'
import { estilos, type Estilo, type Product } from '../data/products'
import { COLOR_GROUPS, PRICE_RANGES, colorsOf } from '../data/helpers'
import ProductGrid from './ProductGrid'

const chip = (on: boolean) =>
  `label rounded-full border px-3 py-2 transition-colors ${on ? 'border-ink bg-ink text-pearl' : 'border-rose bg-pearl/70 hover:border-gold'}`

const toggle = <T,>(set: Set<T>, v: T) => {
  const n = new Set(set)
  if (n.has(v)) n.delete(v)
  else n.add(v)
  return n
}

// Filtros por color, precio y tipo de uso, con contador de resultados.
export default function FilteredGrid({ items, title }: { items: Product[]; title?: string }) {
  const [colors, setColors] = useState<Set<string>>(new Set())
  const [prices, setPrices] = useState<Set<number>>(new Set())
  const [uses, setUses] = useState<Set<Estilo>>(new Set())
  const [open, setOpen] = useState(false)

  const availableColors = useMemo(() => COLOR_GROUPS.map(([n]) => n).filter((n) => items.some((p) => colorsOf(p).includes(n))), [items])
  const hasUses = items.some((p) => p.estilos?.length)
  const shown = useMemo(
    () =>
      items.filter(
        (p) =>
          (!colors.size || colorsOf(p).some((c) => colors.has(c))) &&
          (!prices.size || [...prices].some((i) => PRICE_RANGES[i][1](p.precio))) &&
          (!uses.size || p.estilos?.some((u) => uses.has(u))),
      ),
    [items, colors, prices, uses],
  )
  const active = colors.size + prices.size + uses.size
  const clear = () => { setColors(new Set()); setPrices(new Set()); setUses(new Set()) }

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-rose/60 py-3">
          <button className="label rounded-full border border-ink px-4 py-2" aria-expanded={open} onClick={() => setOpen(!open)}>
            Filtros{active ? ` (${active})` : ''}
          </button>
          <p className="text-sm" aria-live="polite">Mostrando <strong className="font-medium">{shown.length}</strong> {shown.length === 1 ? 'modelo' : 'modelos'}</p>
          {active > 0 && <button onClick={clear} className="text-sm underline hover:text-gold">Limpiar filtros</button>}
        </div>
        <div className={`${open ? 'block' : 'hidden'} space-y-4 py-4`}>
          {availableColors.length > 1 && (
            <fieldset>
              <legend className="label mb-2">Color</legend>
              <div className="flex flex-wrap gap-2">
                {availableColors.map((c) => <button key={c} aria-pressed={colors.has(c)} onClick={() => setColors(toggle(colors, c))} className={chip(colors.has(c))}>{c}</button>)}
              </div>
            </fieldset>
          )}
          <fieldset>
            <legend className="label mb-2">Precio</legend>
            <div className="flex flex-wrap gap-2">
              {PRICE_RANGES.map(([l], i) => <button key={l} aria-pressed={prices.has(i)} onClick={() => setPrices(toggle(prices, i))} className={chip(prices.has(i))}>{l}</button>)}
            </div>
          </fieldset>
          {hasUses && (
            <fieldset>
              <legend className="label mb-2">Para usar</legend>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(estilos) as Estilo[]).map((u) => <button key={u} aria-pressed={uses.has(u)} onClick={() => setUses(toggle(uses, u))} className={chip(uses.has(u))}>{estilos[u].titulo}</button>)}
              </div>
            </fieldset>
          )}
        </div>
      </div>
      <ProductGrid items={shown} title={title} />
    </div>
  )
}
