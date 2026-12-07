import Reveal from './Reveal'

const base = import.meta.env.BASE_URL

// Tomas de la fábrica: /public/img/fabrica-tomas/toma-1.jpg … toma-6.jpg
const TOMAS = [
  { n: 1, t: 'Corte con troquel', alt: 'Troquel cortando piezas de cuero' },
  { n: 2, t: 'Costura', alt: 'Máquina de coser armando el zapato' },
  { n: 3, t: 'Pegado', alt: 'Aplicando pegante a la plantilla Dahyacob' },
  { n: 4, t: 'Producción', alt: 'Mocasines dorados en el estante de la fábrica' },
  { n: 5, t: 'Suelas', alt: 'Suelas listas para pegar' },
  { n: 6, t: 'Acabados a mano', alt: 'Manos trabajando el cuero' },
]

export default function Santander() {
  return (
    <section id="fabrica-santander" aria-labelledby="sa-t" className="bg-ink py-20 text-white lg:py-28">
      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <p className="font-script text-4xl text-[#f2d98a]">Nuestra fábrica</p>
        <h2 id="sa-t" className="mt-1 font-serif text-4xl font-bold uppercase leading-tight lg:text-5xl">Hecho en Santander, par por par</h2>
        <div className="mx-auto mt-5 h-px w-[100px] bg-gold" />
        <p className="mt-6 text-lg font-light leading-8">
          Dahyacob nace en nuestra propia fábrica, en Santander, Colombia. Aquí cortamos, cosemos y armamos a mano cada par,
          para entregarte calzado en cuero hecho en Colombia de principio a fin.
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {['Santander, Colombia', '100% cuero', 'Hecho a mano'].map((x) => <li key={x} className="rounded-full border border-white/40 px-4 py-1.5 text-sm">{x}</li>)}
        </ul>
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-[1100px] grid-cols-2 gap-3 px-5 md:grid-cols-3 lg:gap-4 lg:px-0">
        {TOMAS.map((t, i) => (
          <Reveal key={t.n} delay={(i % 3) * 100}>
            <figure className="group overflow-hidden bg-black">
              <img src={`${base}img/fabrica-tomas/toma-${t.n}.jpg`} alt={t.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" />
              <figcaption className="label bg-ink px-3 py-3 text-center text-[11px]">{t.t}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
