import { useState } from 'react'
import { Play } from 'lucide-react'
import Reveal from './Reveal'

const base = import.meta.env.BASE_URL

const PASOS = [
  ['01', 'Cortamos', 'Cada pieza de cuero se corta con troquel y se prepara para armar tu par.'],
  ['02', 'Cosemos', 'Las costuras se hacen con cuidado, una por una.'],
  ['03', 'Armamos y pegamos a mano', 'Pegamos las suelas y armamos el par a mano, hasta dejarlo listo para ti.'],
]

// Biografía de la fábrica, con el video del taller (se reproduce al tocar el botón)
export default function Santander() {
  const [play, setPlay] = useState(false)
  return (
    <section id="fabrica-santander" aria-labelledby="sa-t" className="bg-ink py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-[1224px] items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-0">
        <Reveal className="mx-auto w-full max-w-sm lg:order-2">
          <div className="relative aspect-[9/16] overflow-hidden rounded-t-full border border-white/30 bg-black shadow-2xl">
            {play ? (
              <video src={`${base}img/fabrica.mp4`} poster={`${base}img/fabrica-poster.jpg`} autoPlay muted loop playsInline controls className="h-full w-full object-cover" aria-label="Así hacemos tus zapatos en nuestra fábrica en Santander" />
            ) : (
              <>
                <img src={`${base}img/fabrica-poster.jpg`} alt="Mocasines dorados en el estante de la fábrica de Dahyacob" loading="lazy" className="h-full w-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button onClick={() => setPlay(true)} aria-label="Ver el video de la fábrica" className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-ink transition-transform hover:bg-gold hover:text-white">
                  <Play size={30} className="ml-1" />
                </button>
                <p className="absolute bottom-8 left-0 right-0 text-center font-script text-3xl text-[#f2d98a]">Mira cómo lo hacemos</p>
              </>
            )}
          </div>
        </Reveal>

        <Reveal className="lg:order-1">
          <p className="font-script text-4xl text-[#f2d98a]">Nuestra historia</p>
          <h2 id="sa-t" className="mt-1 font-serif text-4xl font-bold uppercase leading-tight lg:text-5xl">Hecho en Santander, par por par</h2>
          <div className="mt-5 h-px w-[100px] bg-gold" />
          <p className="mt-6 text-lg font-light leading-8">
            Dahyacob nace en nuestra propia fábrica, en Santander, Colombia. Aquí trabajamos el cuero con nuestras manos y fabricamos calzado
            y accesorios que se sienten bien desde el primer día.
          </p>
          <p className="mt-4 font-light leading-7">
            Por eso podemos cuidar cada detalle, desde el corte hasta el último acabado, y entregarte un zapato hecho en Colombia, de principio a fin.
          </p>
          <ol className="mt-8 space-y-5">
            {PASOS.map(([n, t, d]) => (
              <li key={n} className="flex gap-4">
                <span className="font-display text-3xl leading-none text-gold">{n}</span>
                <div>
                  <p className="label">{t}</p>
                  <p className="mt-1 text-sm font-light text-white/80">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="mt-8 flex flex-wrap gap-3">
            {['Santander, Colombia', '100% cuero', 'Hecho a mano'].map((x) => <li key={x} className="rounded-full border border-white/40 px-4 py-1.5 text-sm">{x}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
