import { Sparkles } from 'lucide-react'
import Reveal from './Reveal'

export default function QuizBanner() {
  return (
    <section aria-label="Encuentra tu par" className="bg-rose">
      <Reveal className="mx-auto flex max-w-[1152px] flex-col items-center justify-between gap-4 px-5 py-8 text-center md:flex-row md:text-left">
        <div>
          <p className="flex items-center justify-center gap-2 font-script text-3xl text-ink md:justify-start"><Sparkles size={20} />¿No sabes cuál elegir?</p>
          <p className="mt-1 font-serif text-2xl font-bold uppercase">Encuentra tu par en 3 preguntas</p>
        </div>
        <a href="#/quiz" className="btn shrink-0">Empezar el quiz</a>
      </Reveal>
    </section>
  )
}
