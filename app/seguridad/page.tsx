import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Seguridad en la escalada',
  description:
    'Principios, protocolos y cultura de la seguridad en la escalada en roca. Todo escalador debe conocerlos.',
}

const principios = [
  {
    num: '01',
    title: 'Verificación cruzada',
    body: 'Antes de cada inicio, el escalador y el asegurador se verifican mutuamente: nudo de encordamiento, arnés, dispositivo de aseguramiento. La verificación cruzada es el protocolo más importante de la escalada deportiva y debe convertirse en un hábito automático.',
  },
  {
    num: '02',
    title: 'Comunicación clara',
    body: 'La escalada tiene un vocabulario estandarizado de comandos entre escalador y asegurador. "Escalo", "seguro", "cuerda", "bájame": señales inequívocas que deben usarse consistentemente y cuyo significado debe acordarse antes de comenzar, especialmente en entornos ruidosos o con visibilidad limitada.',
  },
  {
    num: '03',
    title: 'Caída controlada',
    body: 'Saber caer es una habilidad que se aprende. Una caída mal gestionada —agarrarse al material, girar en el aire, extender los brazos— puede convertir una situación segura en una lesión. El entrenamiento de caídas progresivas es parte de la formación de cualquier escalador.',
  },
  {
    num: '04',
    title: 'Revisión del material',
    body: 'El material de seguridad tiene una vida útil determinada por el fabricante, los ciclos de uso y las condiciones de almacenamiento. La cuerda, el arnés y los mosquetones deben inspeccionarse antes de cada uso y reemplazarse cuando presentan signos de desgaste o tras impactos severos.',
  },
  {
    num: '05',
    title: 'Evaluación del entorno',
    body: 'El estado de la roca, las condiciones climáticas, la calidad de los anclajes y la presencia de otros escaladores son variables que deben evaluarse antes y durante cada ascenso. La roca húmeda, el viento fuerte o los anclajes oxidados pueden cambiar radicalmente la ecuación de seguridad.',
  },
  {
    num: '06',
    title: 'Formación continua',
    body: 'La seguridad en la escalada no es un conocimiento que se adquiere una vez y se aplica de por vida. Las técnicas evolucionan, el material mejora, y la experiencia en distintos tipos de roca y modalidades amplía el criterio. La formación continua con instructores certificados es una inversión en seguridad.',
  },
]

const nudos = [
  { name: 'Nudo ocho', uso: 'Encordamiento al arnés', desc: 'El más usado en escalada deportiva. Su forma inequívoca facilita la verificación.' },
  { name: 'Nudo dinámico (UIAA)', uso: 'Aseguramiento de emergencia', desc: 'Permite frenar la cuerda directamente en el mosquetón cuando no hay dispositivo.' },
  { name: 'Prusik', uso: 'Bloqueo y autorescate', desc: 'Nudo de fricción con cordino. Se desliza sin carga, bloquea con tensión.' },
  { name: 'Nudo de guía', uso: 'Puntos intermedios', desc: 'Crea lazos fijos en la cuerda para sistemas de anclaje y rescate.' },
]

export default function SeguridadPage() {
  return (
    <>
      <PageHero
        eyebrow="Seguridad"
        title="Cultura de la seguridad"
        subtitle="La escalada tiene riesgos reales que se gestionan con conocimiento, práctica y criterio. No con suerte."
        image="/images/seguridad.png"
        imageAlt="Escaladores revisando equipamiento de seguridad al pie de la pared"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                La seguridad no es un límite a la escalada: es su condición de posibilidad.
                Sin ella, la práctica no es sostenible.
              </p>
            </SectionReveal>
            <SectionReveal className="lg:col-span-5" delay={0.1}>
              <p className="text-base text-[#8a7a65] leading-relaxed pt-2">
                La escalada es una actividad con riesgos inherentes que no pueden eliminarse
                completamente, pero sí gestionarse de manera efectiva. La diferencia entre
                una práctica segura y una peligrosa está en el conocimiento, la preparación
                y la cultura que cada escalador lleva consigo.
              </p>
            </SectionReveal>
          </div>

          {/* Principios */}
          <SectionReveal>
            <h2 className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-12">
              — Principios de seguridad
            </h2>
          </SectionReveal>

          <div className="flex flex-col gap-0 mb-24">
            {principios.map((p, i) => (
              <SectionReveal key={p.num} delay={i * 0.05}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-b border-[#1a1814]">
                  <div className="md:col-span-1">
                    <span className="text-[10px] tracking-widest text-[#3d3830]">{p.num}</span>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="font-serif text-xl font-light text-[#d97236]">{p.title}</h3>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-sm text-[#6b6560] leading-relaxed">{p.body}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>

          {/* Nudos section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-5">
              <div className="relative h-72 md:h-[420px] overflow-hidden">
                <Image
                  src="/images/equipamiento.png"
                  alt="Material de seguridad: cuerda, mosquetones, arnés"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/60 to-transparent" />
              </div>
            </SectionReveal>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <SectionReveal>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-[#ede4d3]">
                  Nudos esenciales
                </h2>
                <p className="mt-4 text-base text-[#8a7a65] leading-relaxed">
                  Cada nudo tiene una función específica. Conocerlos en profundidad
                  —y practicarlos hasta la automatización— forma parte del bagaje
                  básico de cualquier escalador.
                </p>
              </SectionReveal>
              {nudos.map((n, i) => (
                <SectionReveal key={n.name} delay={0.1 + i * 0.07}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-5 border-b border-[#1a1814]">
                    <div>
                      <h4 className="font-serif text-lg text-[#d4c5aa]">{n.name}</h4>
                      <p className="text-xs text-[#d97236] mt-1">{n.uso}</p>
                    </div>
                    <p className="text-sm text-[#6b6560] leading-relaxed">{n.desc}</p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Warning callout */}
          <SectionReveal>
            <div className="border-l-4 border-[#d97236] pl-8 py-4 mb-16">
              <p className="font-serif text-xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                El conocimiento teórico sobre seguridad no es suficiente. La escalada segura
                se aprende con práctica guiada, idealmente con instructores certificados,
                en entornos progresivos y con tiempo para consolidar cada habilidad antes
                de avanzar a la siguiente.
              </p>
            </div>
          </SectionReveal>

          {/* Nav */}
          <SectionReveal>
            <div className="flex flex-wrap gap-6">
              {[
                { label: 'Equipamiento', href: '/equipamiento' },
                { label: 'Guía para principiantes', href: '/guia-principiantes' },
                { label: 'Técnicas', href: '/tecnicas-y-entrenamiento' },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#4a4540] hover:text-[#d97236] transition-colors duration-300"
                >
                  <span className="w-4 h-px bg-current group-hover:w-7 transition-all duration-300" />
                  {l.label}
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
      </article>
    </>
  )
}
