import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Curiosidades sobre la escalada',
  description:
    'Datos, historias y aspectos poco conocidos de la escalada en roca y el alpinismo en Argentina.',
}

const curiosidades = [
  {
    num: '001',
    title: 'El sistema de graduación más difícil del mundo tiene 50 años',
    body: 'El sistema de graduación francés, el más usado en Argentina, fue formalizado en los años 70 del siglo XX. Los primeros grados 8a —hoy considerados una dificultad de alto rendimiento pero no excepcional— tardaron décadas en ser superados. Actualmente existen rutas con grado 9c, lo que habría parecido imposible a los escaladores de los años 80.',
  },
  {
    num: '002',
    title: 'Las paredes del Fitz Roy se llaman por nombres de alas',
    body: 'Las distintas caras del macizo del Fitz Roy reciben nombres que hacen referencia a los puntos cardinales y a las condiciones que prevalecen en ellas. La cara norte, expuesta al sol, es muy diferente a la sur, donde el granito permanece húmedo durante largos períodos. La elección de la cara a escalar tiene implicancias técnicas significativas.',
  },
  {
    num: '003',
    title: 'El magnesio cambia el color de la roca',
    body: 'El carbonato de magnesio que los escaladores aplican en sus manos deja marcas visibles en los agarres más utilizados. En sectores de escalada con mucha actividad, estas marcas blancas dibujan literalmente el "camino" de la ruta. Algunos sectores prohíben su uso para preservar la apariencia natural de la roca.',
  },
  {
    num: '004',
    title: 'Los tendones de los dedos tardan años en adaptarse',
    body: 'La fuerza muscular puede desarrollarse en semanas de entrenamiento intenso. Los tejidos conectivos —tendones y poleas de los dedos— tienen un proceso de adaptación mucho más lento: años de estímulo gradual. Esta asimetría es la causa principal de las lesiones de escaladores jóvenes que aumentan la carga de entrenamiento más rápido que lo que sus tendones pueden soportar.',
  },
  {
    num: '005',
    title: 'La escalada de velocidad tiene un tiempo estándar imposible de 1985',
    body: 'En los años 80, los escaladores más rápidos del mundo tardaban más de 20 segundos en completar la pared estandarizada de velocidad. Los récords actuales están cerca de los 5 segundos en categoría masculina. El progreso no vino solo del entrenamiento: las técnicas de movimiento y la comprensión biomecánica del ascenso vertical cambiaron radicalmente.',
  },
  {
    num: '006',
    title: 'Los bloques patagónicos viajan sin verse',
    body: 'El granito que conforma los bloques de boulder dispersos en los valles patagónicos fue transportado por glaciares durante las últimas glaciaciones. Cada bloque tiene una historia geológica propia y puede haberse originado a kilómetros de donde descansa hoy. La calidad de la roca varía notablemente de un bloque a otro según su historia de exposición.',
  },
  {
    num: '007',
    title: 'El "flow" es medible en el cerebro',
    body: 'El estado de concentración profunda que describen los escaladores durante el ascenso —llamado "flow" en psicología deportiva— tiene correlatos neurológicos medibles. Los estudios de neuroimagen muestran patrones de activación cerebral distintos durante este estado: menor actividad en áreas asociadas al pensamiento autorreferencial y mayor actividad en áreas motoras y atencionales.',
  },
  {
    num: '008',
    title: 'La primera competencia de escalada se realizó en la URSS',
    body: 'Las competencias de escalada comenzaron en la Unión Soviética en la década de 1940, donde la escalada tenía un carácter masivo y deportivo. Las primeras competencias internacionales reconocidas se celebraron en la década de 1980. La inclusión olímpica en Tokio 2020 fue el resultado de décadas de trabajo de la comunidad internacional.',
  },
  {
    num: '009',
    title: 'El Aconcagua tiene más tráfico que el Everest por accesibilidad',
    body: 'A pesar de ser la montaña más alta del hemisferio occidental con sus 6.962 metros, el Aconcagua no requiere el equipamiento técnico extremo del Everest. La ruta normal no presenta dificultades técnicas de escalada, aunque la altitud es un factor crítico. Esta accesibilidad relativa lo convierte en uno de los destinos de alta montaña con mayor cantidad de intentos anuales.',
  },
  {
    num: '010',
    title: 'La resina en las zapatillas dura lo que dura la escalada',
    body: 'La goma de alta fricción de las zapatillas de escalada tiene una vida útil limitada. Con el uso, la textura superficial de la suela se desgasta y la fricción disminuye. Las zapatillas pueden recaularse —se retira la suela vieja y se pega una nueva— varias veces antes de reemplazarse completamente, lo que extiende su vida útil y reduce el impacto económico y ambiental.',
  },
]

export default function CuriosidadesPage() {
  return (
    <>
      <PageHero
        eyebrow="Curiosidades"
        title="Lo que no siempre se cuenta"
        subtitle="Aspectos sorprendentes, datos poco conocidos y perspectivas inesperadas sobre el mundo de la escalada."
        image="/images/curiosidades.png"
        imageAlt="Manos de escalador con tiza sobre roca, primer plano"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <SectionReveal className="mb-20">
            <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed max-w-3xl text-balance">
              La escalada tiene capas. Debajo de la superficie de técnica y esfuerzo
              hay una disciplina con historia, ciencia, controversia y belleza propias.
            </p>
          </SectionReveal>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1a1814]">
            {curiosidades.map((c, i) => (
              <SectionReveal key={c.num} delay={Math.floor(i / 2) * 0.07 + (i % 2) * 0.04}>
                <div className="bg-[#0f0e0c] p-8 md:p-10 h-full flex flex-col gap-5">
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] tracking-[0.3em] text-[#2a2620] font-mono">
                      {c.num}
                    </span>
                    <div className="flex-1 h-px bg-[#1a1814]" />
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-light text-[#d4c5aa] leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-sm text-[#6b6560] leading-relaxed flex-1">{c.body}</p>
                </div>
              </SectionReveal>
            ))}
          </div>

          {/* CTA */}
          <SectionReveal>
            <div className="mt-20 flex flex-col md:flex-row md:items-center gap-8 md:gap-16 py-12 border-t border-[#1a1814]">
              <p className="font-serif text-xl font-light text-[#8a7a65] text-balance max-w-sm">
                Para conocer más sobre la historia y la práctica de la escalada en Argentina:
              </p>
              <div className="flex flex-wrap gap-6">
                {[
                  { label: 'Historia', href: '/historia' },
                  { label: 'Blog', href: '/blog' },
                  { label: 'Entornos', href: '/entornos' },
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
            </div>
          </SectionReveal>
        </div>
      </article>
    </>
  )
}
