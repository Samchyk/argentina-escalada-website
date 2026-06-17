import Link from 'next/link'
import Image from 'next/image'
import { SectionReveal } from '@/components/ui/SectionReveal'

const pillars = [
  { label: 'Técnica', href: '/tecnicas-y-entrenamiento', num: '01' },
  { label: 'Historia', href: '/historia', num: '02' },
  { label: 'Seguridad', href: '/seguridad', num: '03' },
  { label: 'Naturaleza', href: '/entornos', num: '04' },
]

export function HomeIntro() {
  return (
    <section className="relative bg-[#0f0e0c] py-24 md:py-36 overflow-hidden">
      {/* Subtle rock texture accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
        <Image
          src="/images/rock-texture.png"
          alt=""
          fill
          className="object-cover"
          sizes="33vw"
          aria-hidden
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Asymmetric two-column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start">

          {/* Left: large display quote */}
          <div className="lg:col-span-7 lg:pr-16">
            <SectionReveal>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-8">
                — La esencia
              </p>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <h2 className="font-serif text-[clamp(2rem,5vw,4.5rem)] font-light text-[#ede4d3] leading-[1.1] tracking-tight text-balance">
                Donde la roca y el cuerpo{' '}
                <em className="text-[#d97236] not-italic">dialogan</em>
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.2}>
              <p className="mt-8 text-base md:text-lg text-[#8a7a65] leading-relaxed max-w-xl">
                La escalada es una disciplina que combina fuerza, equilibrio y
                lectura del terreno. En Argentina, las paredes de granito patagónico
                y las formaciones andinas ofrecen un escenario único para explorar
                esta práctica en sus múltiples formas.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.3}>
              <Link
                href="/que-es-la-escalada"
                className="inline-flex items-center gap-3 mt-10 text-[11px] tracking-[0.25em] uppercase text-[#d97236] hover:text-[#e8935a] transition-colors duration-300 group"
              >
                <span className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300" />
                Qué es la escalada
              </Link>
            </SectionReveal>
          </div>

          {/* Right: pillars list */}
          <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#2a2620]">
            <SectionReveal delay={0.15}>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-8">
                — Áreas de exploración
              </p>
            </SectionReveal>
            <div className="flex flex-col">
              {pillars.map((p, i) => (
                <SectionReveal key={p.num} delay={0.2 + i * 0.08}>
                  <Link
                    href={p.href}
                    className="group flex items-center justify-between py-5 border-b border-[#2a2620] hover:border-[#3d3830] transition-colors duration-300"
                  >
                    <div className="flex items-center gap-5">
                      <span className="text-[10px] tracking-widest text-[#3d3830] group-hover:text-[#4a4540] transition-colors">
                        {p.num}
                      </span>
                      <span className="font-serif text-2xl md:text-3xl font-light text-[#8a7a65] group-hover:text-[#ede4d3] transition-colors duration-300">
                        {p.label}
                      </span>
                    </div>
                    <span className="text-[#2a2620] group-hover:text-[#d97236] transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom stat strip */}
        <SectionReveal delay={0.3}>
          <div className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-px bg-[#2a2620]">
            {[
              { val: '+1.400', label: 'metros de desnivel en El Chaltén' },
              { val: '5', label: 'modalidades de escalada' },
              { val: '+30', label: 'sectores de escalada en el país' },
              { val: '6.962 m', label: 'Aconcagua, el pico más alto' },
            ].map((s) => (
              <div key={s.val} className="bg-[#0f0e0c] p-6 md:p-8">
                <p className="font-serif text-3xl md:text-4xl font-light text-[#d97236]">{s.val}</p>
                <p className="mt-2 text-xs text-[#4a4540] leading-relaxed">{s.label}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
