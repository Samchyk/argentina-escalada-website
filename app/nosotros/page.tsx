import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import { ContactForm } from '@/components/nosotros/ContactForm'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nosotros',
  description:
    'Argentina Escalada es un portal educativo e informativo sobre la escalada en roca en Argentina. Conocé quiénes somos y cómo contactarnos.',
}

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Argentina Escalada"
        subtitle="Un portal independiente dedicado a la escalada en roca en Argentina."
        image="/images/about.png"
        imageAlt="Vista del Cerro Torre y Fitz Roy al amanecer desde El Chaltén"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* About */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                Argentina Escalada es un portal educativo e informativo sobre
                la escalada en roca en Argentina, creado para documentar y difundir
                esta práctica en sus múltiples dimensiones.
              </p>
            </SectionReveal>
            <SectionReveal className="lg:col-span-5" delay={0.1}>
              <div className="flex flex-col gap-5 pt-2">
                <p className="text-base text-[#8a7a65] leading-relaxed">
                  Nuestro objetivo es crear un recurso de referencia en español
                  sobre la escalada en el contexto argentino: sus entornos naturales,
                  su historia, sus técnicas y su cultura.
                </p>
                <p className="text-base text-[#8a7a65] leading-relaxed">
                  El contenido de este sitio es informativo y educativo. No constituye
                  asesoramiento profesional de seguridad. La escalada es una actividad
                  con riesgos inherentes que deben gestionarse con formación adecuada.
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Wide image banner */}
          <SectionReveal className="mb-24">
            <div className="relative h-64 md:h-80 overflow-hidden">
              <Image
                src="/images/patagonia.png"
                alt="Paisaje patagónico al amanecer"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0f0e0c]/70 to-[#0f0e0c]/20" />
              <div className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2 max-w-xs">
                <p className="font-serif text-2xl md:text-3xl font-light text-[#ede4d3] text-balance leading-tight">
                  La roca argentina merece ser documentada.
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Values */}
          <SectionReveal className="mb-24">
            <h2 className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-10">
              — Nuestros principios
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2a2620]">
              {[
                {
                  title: 'Rigor',
                  body: 'La información publicada en este sitio está basada en fuentes verificadas y en la experiencia de escaladores activos. Priorizamos la precisión sobre la velocidad.',
                },
                {
                  title: 'Accesibilidad',
                  body: 'Queremos que la escalada sea comprensible para quien llega por primera vez y al mismo tiempo interesante para quienes ya practican. Escribimos para todos.',
                },
                {
                  title: 'Respeto por el entorno',
                  body: 'La escalada ocurre en entornos naturales frágiles. Promovemos prácticas que minimicen el impacto en la roca, la flora y la fauna de los sectores de escalada.',
                },
              ].map((v) => (
                <div key={v.title} className="bg-[#0f0e0c] p-8">
                  <h3 className="font-serif text-xl font-light text-[#d97236] mb-4">{v.title}</h3>
                  <p className="text-sm text-[#6b6560] leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </SectionReveal>

          {/* Contact */}
          <div id="contacto" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <SectionReveal className="lg:col-span-5">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-[#ede4d3] mb-6">
                Contacto
              </h2>
              <p className="text-base text-[#8a7a65] leading-relaxed mb-8">
                Para consultas, colaboraciones, correcciones o simplemente para
                compartir tu experiencia en la escalada argentina.
              </p>
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540] mb-1">Email</p>
                  <a
                    href="mailto:info@argentinaescalada.com"
                    className="text-sm text-[#8a7a65] hover:text-[#d97236] transition-colors duration-300"
                  >
                    info@argentinaescalada.com
                  </a>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540] mb-1">
                    Tiempo de respuesta
                  </p>
                  <p className="text-sm text-[#6b6560]">2–5 días hábiles</p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal className="lg:col-span-7" delay={0.1} direction="right">
              <ContactForm />
            </SectionReveal>
          </div>
        </div>
      </article>
    </>
  )
}
