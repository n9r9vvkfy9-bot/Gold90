const base = import.meta.env.BASE_URL

// Video de la fábrica: /public/img/fabrica.mp4 (portada: fabrica-poster.jpg)
export default function Hero() {
  return (
    <section aria-label="Bienvenida" className="relative min-h-[600px] overflow-hidden bg-gradient-to-br from-[#3b2a31] via-[#6d3f52] to-[#c98aa1] lg:min-h-[760px]">
      <div className="mx-auto grid h-full min-h-[600px] max-w-7xl items-center lg:min-h-[760px] lg:grid-cols-2 lg:px-[108px]">
        <div className="absolute inset-0 lg:relative lg:order-2 lg:mx-auto lg:h-[640px] lg:w-[360px] lg:overflow-hidden lg:rounded-t-full lg:border lg:border-white/60 lg:shadow-2xl">
          <video
            src={`${base}img/fabrica.mp4`} poster={`${base}img/fabrica-poster.jpg`}
            autoPlay muted loop playsInline preload="auto" aria-label="Así hacemos tus zapatos en nuestra fábrica en Santander"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45 lg:bg-black/10" />
        </div>
        <div className="relative z-10 px-6 text-white lg:order-1 lg:px-0">
          <p className="rise font-script text-3xl text-[#f2d98a]">Hecho a mano en Santander, Colombia</p>
          <h1 className="rise mt-2 max-w-2xl font-serif text-4xl font-bold uppercase leading-tight lg:text-[46px]" style={{ animationDelay: '150ms' }}>Te damos la bienvenida a Dahyacob</h1>
          <p className="rise mt-3 text-xl font-light lg:text-[22px]" style={{ animationDelay: '300ms' }}>Calidad y comodidad 100% en cuero</p>
          <button onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })} className="btn rise mt-6 inline-block" style={{ animationDelay: '450ms' }}>Ver colección</button>
          <a href="#/quiz" className="btn rise ml-3 mt-6 inline-block !border !border-white !bg-transparent !text-white hover:!bg-white hover:!text-ink" style={{ animationDelay: '600ms' }}>Encuentra tu par</a>
        </div>
      </div>
    </section>
  )
}
