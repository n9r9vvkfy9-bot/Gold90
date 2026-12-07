import type { Product } from './products'

// Miniatura liviana para tarjetas y carrito (img/t/...). La foto grande solo se usa en la ficha.
export const thumb = (path: string) => path.replace(/^img\//, 'img/t/')

export const COLOR_GROUPS: [string, RegExp][] = [
  ['Negro', /negr/i],
  ['Blanco', /blanc/i],
  ['Crema y beige', /crema|beige|nude|champ|arena/i],
  ['Dorado', /dorad|oro\b|bronce/i],
  ['Plata y peltre', /plata|peltre/i],
  ['Café y camel', /caf[eé]|camel|cobre|mostaza|chocolate/i],
  ['Rojo y vino', /roj|vino/i],
  ['Rosa y fucsia', /rosa|fucsia/i],
  ['Azul', /azul/i],
  ['Verde', /verde/i],
  ['Animal print', /animal|leopard|jirafa|reptil|cocodrilo/i],
]

export const colorsOf = (p: Product): string[] => {
  const text = `${p.nombre} ${(p.colores ?? []).join(' ')}`
  return COLOR_GROUPS.filter(([, re]) => re.test(text)).map(([n]) => n)
}

export const PRICE_RANGES: [string, (n: number) => boolean][] = [
  ['Hasta $130.000', (n) => n > 0 && n <= 130000],
  ['$131.000 a $150.000', (n) => n > 130000 && n <= 150000],
  ['Más de $150.000', (n) => n > 150000],
]
