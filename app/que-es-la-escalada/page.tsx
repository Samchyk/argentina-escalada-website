import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Qué es la escalada',
  description:
    'La escalada es mucho más que un deporte. Es una disciplina que integra fuerza, técnica, lectura del terreno y gestión mental en contacto con la naturaleza.',
}

export default function QueEsPage() {
  return (
    <>
      <PageHero
        eyebrow="Fundamentos"
        title="Qué es la escalada"
        subtitle="Una disciplina que integra cuerpo, mente y naturaleza en el ascenso vertical."
        image="/images/tecnica.png"
        imageAlt="Escalador en técnica perfecta sobre pared de roca"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
            <SectionReveal className="lg:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                La escalada es la práctica de ascender superficies verticales
                —naturales o artificiales— utilizando el cuerpo como herramienta
                principal.
              </p>
            </SectionReveal>
            <SectionReveal className="lg:col-span-5" delay={0.1}>
              <div className="flex flex-col gap-5 pt-2">
                <p className="text-base text-[#8a7a65] leading-relaxed">
                  A diferencia de otros deportes donde el entorno es estandarizado,
                  la escalada en roca ocurre en un medio completamente variable.
                  Cada pared, cada sector, cada vía presenta un conjunto único de
                  desafíos que el escalador debe leer e interpretar antes de actuar.
                </p>
                <p className="text-base text-[#8a7a65] leading-relaxed">
                  Esta variabilidad constante es uno de los aspectos más fascinantes
                  de la disciplina: no hay dos rutas iguales, y la habilidad no se
                  mide solo por la fuerza sino por la capacidad de adaptarse a
                  situaciones siempre nuevas.
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Three pillars */}
          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2a2620] mb-20">
              {[
                {
                  title: 'Cuerpo',
                  text: 'Fuerza específica, flexibilidad, coordinación y resistencia. El cuerpo del escalador se adapta progresivamente a las demandas del ascenso vertical.',
                },
                {
                  title: 'Mente',
                  text: 'Gestión del miedo, concentración, lectura del terreno y toma de decisiones bajo presión. La dimensión mental es inseparable del rendimiento físico.',
                },
                {
                  title: 'Entorno',
                  text: 'La roca, el clima, la altura y la geografía son variables que el escalador aprende a leer. El entorno natural es parte constitutiva de la experiencia.',
                },
              ].map((p) => (
                <div key={p.title} className="bg-[#0f0e0c] p-8 md:p-10">
                  <h3 className="font-serif text-2xl font-light text-[#d97236] mb-4">{p.title}</h3>
                  <p className="text-sm text-[#6b6560] leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </SectionReveal>

          {/* Deep dive content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-7 flex flex-col gap-8">
              <SectionReveal>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-[#ede4d3]">
                  Una actividad milenaria
                </h2>
                <p className="mt-5 text-base text-[#8a7a65] leading-relaxed">
                  Los seres humanos han escalado rocas desde tiempos prehistóricos, ya sea
                  en busca de refugio, alimento o por necesidad de exploración. Sin embargo,
                  la escalada como práctica deliberada con técnica propia y sistemas de
                  seguridad especializados es un fenómeno relativamente reciente, consolidado
                  en el siglo XX.
                </p>
              </SectionReveal>
              <SectionReveal delay={0.1}>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-[#ede4d3]">
                  Por qué se escala
                </h2>
                <p className="mt-5 text-base text-[#8a7a65] leading-relaxed">
                  Las motivaciones son tan variadas como los practicantes. Para algunos es
                  la búsqueda de rendimiento físico y la superación de límites medibles.
                  Para otros, es la inmersión en paisajes naturales inaccesibles de otra
                  manera. Hay quienes encuentran en la escalada una práctica meditativa,
                  una vía de concentración absoluta que silencia el ruido cotidiano.
                </p>
                <p className="mt-4 text-base text-[#8a7a65] leading-relaxed">
                  La comunidad que se forma alrededor de la escalada también es parte de
                  su atracción: compartir la cuerda con otro ser humano genera vínculos de
                  confianza que pocas actividades logran.
                </p>
              </SectionReveal>
              <SectionReveal delay={0.2}>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-[#ede4d3]">
                  La graduación de la dificultad
                </h2>
                <p className="mt-5 text-base text-[#8a7a65] leading-relaxed">
                  Las vías de escalada se gradúan en sistemas numéricos o alfanuméricos
                  que indican su dificultad técnica. En Argentina y gran parte de
                  Sudamérica se utiliza el sistema francés, donde los números aumentan
                  con la dificultad y las letras a, b y c subdividen cada grado. El signo
                  + indica el extremo superior de cada subdivisión.
                </p>
                <p className="mt-4 text-base text-[#8a7a65] leading-relaxed">
                  Estas graduaciones son referencias relativas: dependen de la roca, del
                  estilo del escalador y de las condiciones del día. La misma vía puede
                  sentirse más fácil en condiciones de frío y baja humedad, cuando la
                  fricción es mayor, que en un día cálido y húmedo.
                </p>
              </SectionReveal>
            </div>

            {/* Side image */}
            <SectionReveal className="lg:col-span-5" direction="right">
              <div className="relative h-72 md:h-[500px] overflow-hidden">
                <Image
                  src="/images/rock-texture.png"
                  alt="Textura de granito patagónico de cerca"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/50 to-transparent" />
              </div>
              <div className="mt-6 p-6 border border-[#2a2620]">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540] mb-3">
                  Continuar leyendo
                </p>
                <div className="flex flex-col gap-2">
                  {[
                    { label: 'Tipos de escalada', href: '/tipos-de-escalada' },
                    { label: 'Técnicas y entrenamiento', href: '/tecnicas-y-entrenamiento' },
                    { label: 'Guía para principiantes', href: '/guia-principiantes' },
                  ].map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="flex items-center gap-3 text-sm text-[#6b6560] hover:text-[#d97236] transition-colors duration-300 py-1.5 group"
                    >
                      <span className="w-3 h-px bg-[#3d3830] group-hover:bg-[#d97236] group-hover:w-5 transition-all duration-300" />
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </article>
    </>
  )
}
