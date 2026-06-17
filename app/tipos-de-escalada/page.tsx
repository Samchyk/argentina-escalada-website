import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tipos de escalada',
  description:
    'Escalada deportiva, boulder, velocidad, clásica y más. Conocé las distintas modalidades que existen y sus características en Argentina.',
}

const tipos = [
  {
    id: 'deportiva',
    num: '01',
    name: 'Escalada deportiva',
    image: '/images/tecnica.png',
    imageAlt: 'Escalador en pared deportiva equipada',
    lead: 'La modalidad más practicada en paredes naturales y artificiales.',
    body: [
      'La escalada deportiva se desarrolla en rutas equipadas con seguros fijos —anclajes en la roca— que el escalador va conectando con la cuerda a medida que sube. Esto permite concentrarse en el rendimiento técnico sin la preocupación de colocar protecciones propias.',
      'Las rutas se gradúan en el sistema francés, que va desde los niveles más accesibles hasta grados de dificultad extrema. En Argentina, la escalada deportiva se practica principalmente en sectores de caliza de Mendoza y en algunos sectores de granito en la Patagonia y la cordillera.',
      'La escuela de escalada deportiva impulsó un incremento notable del nivel técnico en las últimas décadas. Las paredes artificiales en gimnasios urbanos democratizaron el acceso al deporte y permiten entrenar independientemente de las condiciones climáticas.',
    ],
  },
  {
    id: 'boulder',
    num: '02',
    name: 'Boulder',
    image: '/images/boulder.png',
    imageAlt: 'Escalador practicando boulder en bloque natural',
    lead: 'Potencia, técnica y resolución de problemas en alturas moderadas.',
    body: [
      'El boulder es la escalada en bloques de roca natural o en muros artificiales de baja altura, sin el uso de cuerda. La seguridad se garantiza mediante colchonetas —crash pads— que amortiguan las caídas. En espacios de entrenamiento, las colchonetas cubren toda el área bajo el muro.',
      'Cada secuencia de movimientos en un bloque se denomina "problema". La resolución de problemas —encontrar la secuencia correcta de agarres, apoyos y posiciones de cadera— es la esencia del boulder. Es quizás la modalidad más analítica de la escalada.',
      'El boulder tiene una escala de dificultad propia, el sistema Fontainebleau, que va desde niveles básicos hasta los problemas de mayor dificultad del mundo. En Argentina, la comunidad de boulder ha crecido de manera notable en la última década.',
    ],
  },
  {
    id: 'velocidad',
    num: '03',
    name: 'Velocidad',
    image: '/images/rock-texture.png',
    imageAlt: 'Detalle de roca y cuerda en escalada de velocidad',
    lead: 'Una carrera vertical contra el cronómetro.',
    body: [
      'La escalada de velocidad es la modalidad más joven del programa olímpico de escalada. Se disputa en una pared estandarizada a nivel internacional: 15 metros de altura, 5 grados de inclinación positiva y los mismos agarres en las mismas posiciones en cada competencia del mundo.',
      'Esta estandarización permite la comparación directa de tiempos entre atletas de distintos países y épocas. Los récords mundiales actuales rondan los 5 segundos para completar la pared en categoría masculina, una cifra que hace una década parecía imposible.',
      'Argentina tiene una comunidad pequeña pero activa de competidores de velocidad. La disciplina demanda una combinación específica de explosividad, coordinación y técnica de movimiento que difiere bastante de las demás modalidades.',
    ],
  },
  {
    id: 'clasica',
    num: '04',
    name: 'Escalada clásica',
    image: '/images/seguridad.png',
    imageAlt: 'Escaladores en vía clásica colocando seguros propios',
    lead: 'La tradición: colocar las propias protecciones en la roca.',
    body: [
      'La escalada clásica —también llamada trad, de traditional— es la modalidad donde el primer escalador de la cordada no cuenta con seguros fijos. Coloca sus propias protecciones removibles —friends, hexes, empotradores— en fisuras y grietas de la roca, y las recupera al bajar.',
      'Esta práctica exige un nivel de habilidad y juicio superiores al de la escalada deportiva: el escalador debe evaluar la calidad de cada protección, conocer la resistencia de distintos tipos de roca y anticipar los efectos de una eventual caída sobre el sistema montado.',
      'En la Patagonia argentina, la escalada clásica tiene una tradición importante. Las grandes fisuras de granito que caracterizan las paredes del Chaltén y Bariloche son ideales para técnicas de grieta, que forman parte de la tradición clásica del alpinismo.',
    ],
  },
  {
    id: 'alta-montana',
    num: '05',
    name: 'Alta montaña',
    image: '/images/patagonia.png',
    imageAlt: 'Montañistas ascendiendo una cima patagónica',
    lead: 'La escalada en su dimensión más intensa y comprometida.',
    body: [
      'La alta montaña combina la escalada técnica con la expedición: el alpinismo en su forma más pura. Las ascensiones implican manejo de nieve y hielo, bivouacs en altura, orientación en terreno abierto y gestión de los efectos fisiológicos de la altitud.',
      'Argentina tiene una posición privilegiada para esta disciplina. El Aconcagua, en la provincia de Mendoza, es la montaña más alta del hemisferio sur y occidental. Los volcanes y cumbres andinas de distintas provincias ofrecen acceso a una variedad de objetivos de alta montaña sin equivalente en la región.',
      'Las condiciones meteorológicas de los Andes pueden cambiar rápidamente y de manera drástica. La preparación para la alta montaña incluye un componente específico de seguridad, autorrescate y toma de decisiones ante condiciones adversas que la diferencia claramente de las demás modalidades.',
    ],
  },
]

export default function TiposPage() {
  return (
    <>
      <PageHero
        eyebrow="Disciplinas"
        title="Tipos de escalada"
        subtitle="Desde el boulder urbano hasta las cumbres andinas, la escalada adopta múltiples formas."
        image="/images/boulder.png"
        imageAlt="Boulder en granito natural argentino"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <SectionReveal className="mb-20">
            <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed max-w-3xl text-balance">
              La escalada no es una práctica única sino un conjunto de disciplinas
              que comparten el ascenso vertical como principio y se diferencian en
              sus técnicas, su escala, sus entornos y sus culturas.
            </p>
          </SectionReveal>

          {/* Tipos list */}
          <div className="flex flex-col gap-28 md:gap-36">
            {tipos.map((tipo, i) => (
              <section key={tipo.id} id={tipo.id} aria-labelledby={`h-${tipo.id}`}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start ${
                    i % 2 === 1 ? 'lg:direction-rtl' : ''
                  }`}
                >
                  {/* Image */}
                  <SectionReveal
                    className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                    direction={i % 2 === 0 ? 'left' : 'right'}
                  >
                    <div className="relative h-72 md:h-96 overflow-hidden">
                      <Image
                        src={tipo.image}
                        alt={tipo.imageAlt}
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/50 to-transparent" />
                    </div>
                  </SectionReveal>

                  {/* Content */}
                  <div className={`lg:col-span-7 flex flex-col gap-6 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <SectionReveal>
                      <span className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540]">
                        {tipo.num}
                      </span>
                    </SectionReveal>
                    <SectionReveal delay={0.05}>
                      <h2
                        id={`h-${tipo.id}`}
                        className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-[#ede4d3] leading-tight"
                      >
                        {tipo.name}
                      </h2>
                    </SectionReveal>
                    <SectionReveal delay={0.1}>
                      <p className="text-lg text-[#d97236] font-light leading-relaxed">
                        {tipo.lead}
                      </p>
                    </SectionReveal>
                    {tipo.body.map((para, j) => (
                      <SectionReveal key={j} delay={0.12 + j * 0.06}>
                        <p className="text-base text-[#8a7a65] leading-relaxed">{para}</p>
                      </SectionReveal>
                    ))}
                  </div>
                </div>
                {i < tipos.length - 1 && (
                  <div className="mt-20 h-px bg-[#1a1814]" />
                )}
              </section>
            ))}
          </div>

          {/* CTA strip */}
          <SectionReveal>
            <div className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2a2620]">
              {[
                { label: 'Técnicas y entrenamiento', href: '/tecnicas-y-entrenamiento', desc: 'Cómo mejorar en la roca' },
                { label: 'Equipamiento', href: '/equipamiento', desc: 'El material esencial' },
                { label: 'Guía para principiantes', href: '/guia-principiantes', desc: 'Por dónde empezar' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group bg-[#0f0e0c] p-8 hover:bg-[#1a1814] transition-colors duration-300"
                >
                  <p className="text-xs text-[#4a4540] mb-2">{item.desc}</p>
                  <p className="font-serif text-xl text-[#8a7a65] group-hover:text-[#d97236] transition-colors duration-300">
                    {item.label} →
                  </p>
                </Link>
              ))}
            </div>
          </SectionReveal>
        </div>
      </article>
    </>
  )
}
