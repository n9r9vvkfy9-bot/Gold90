import { WHATSAPP } from '../data/products'

const ITEMS: [string, string][] = [
  ['Envíos a todo el país', 'Enviamos con Inter Rapidísimo. La entrega tarda entre 24 y 72 horas.'],
  ['Cómo pedir', 'Elige tus productos, agrégalos al carrito y finaliza el pedido por WhatsApp. Allí confirmamos tu pedido.'],
  ['Formas de pago', 'Pago contra entrega, Addi (compra ahora, paga después) y Sistecrédito (crédito fácil).'],
  ['Tallas', 'Calzado en tallas del 35 al 40. Si dudas, escríbenos por WhatsApp y te ayudamos.'],
]

export default function Envios() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-center font-script text-4xl text-gold">Ayuda</p>
      <h1 className="mt-1 text-center font-serif text-4xl font-bold uppercase">Envíos y pagos</h1>
      <dl className="mt-10 divide-y divide-rose/60 border-y border-rose/60">
        {ITEMS.map(([t, d]) => (
          <div key={t} className="py-5">
            <dt className="label">{t}</dt>
            <dd className="mt-2 font-light leading-7">{d}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 text-center">
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="btn inline-block">Escríbenos por WhatsApp</a>
      </div>
    </section>
  )
}
