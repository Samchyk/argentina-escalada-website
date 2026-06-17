import Link from 'next/link'
import Image from 'next/image'
import { SectionReveal } from '@/components/ui/SectionReveal'

const tipos = [
  {
    num: '01',
    name: 'Roca',
    desc: 'La forma más pura de la escalada. Contacto directo con la piedra natural.',
    href: '/tipos-de-escalada#roca',
  },
  {
    num: '02',
    name: 'Deportiva',
    desc: 'Rutas equipadas con seguros fijos que permiten explorar el límite físico.',
    href: '/tipos-de-escalada#deportiva',
  },
  {
    num: '03',
    name: 'Boulder',
    desc: 'Blocs de baja altura, sin cuerda, con foco en la potencia y la técnica.',
    href: '/tipos-de-escalada#boulder',
  },
  {
    num: '04',
    name: 'Velocidad',
    desc: 'Una carrera vertical contra el cronómetro sobre una pared estandarizada.',
    href: '/tipos-de-escalada#velocidad',
  },
]

export function HomeTipos() {
  return (
    <section className="relative bg-[#1a1814] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <SectionReveal>
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-4">
                — Disciplinas
              </p>
              <h2 className="font-serif text-[clamp(2rem,4.5vw,4rem)] font-light text-[#ede4d3] leading-tight text-balance">
                Tipos de escalada
              </h2>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <Link
              href="/tipos-de-escalada"
              className="inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#d97236] hover:text-[#e8935a] transition-colors duration-300 group shrink-0"
            >
              Ver todas
              <span className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300" />
            </Link>
          </SectionReveal>
        </div>

        {/* Asymmetric grid: image left + list right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Large image */}
          <SectionReveal className="lg:col-span-5" direction="left">
            <div className="relative h-72 md:h-[480px] overflow-hidden">
              <Image
                src="/images/boulder.png"
                alt="Escalador practicando boulder en bloque de granito natural"
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="text-[9px] tracking-[0.35em] uppercase text-[#8a7a65]">
                  Boulder · El Chaltén
                </span>
              </div>
            </div>
          </SectionReveal>

          {/* Types list */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {tipos.map((t, i) => (
              <SectionReveal key={t.num} delay={0.1 + i * 0.07}>
                <Link
                  href={t.href}
                  className="group flex items-start gap-6 py-6 border-b border-[#2a2620] hover:border-[#3d3830] transition-colors duration-300"
                >
                  <span className="text-[10px] tracking-widest text-[#3d3830] group-hover:text-[#4a4540] transition-colors mt-1 shrink-0">
                    {t.num}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-2xl md:text-3xl font-light text-[#8a7a65] group-hover:text-[#ede4d3] transition-colors duration-300">
                        {t.name}
                      </h3>
                      <span className="text-[#2a2620] group-hover:text-[#d97236] transition-all duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#4a4540] group-hover:text-[#6b6560] transition-colors duration-300 leading-relaxed">
                      {t.desc}
                    </p>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
