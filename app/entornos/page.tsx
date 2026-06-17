import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Entornos naturales de escalada en Argentina',
  description:
    'Los grandes sectores de escalada de Argentina: Patagonia, Bariloche, Mendoza, El Chaltén y más.',
}

const entornos = [
  {
    id: 'patagonia',
    region: 'Patagonia Sur',
    name: 'El Chaltén y el macizo del Fitz Roy',
    image: '/images/patagonia.png',
    imageAlt: 'Torres de granito del macizo del Fitz Roy al amanecer',
    desc: 'El Chaltén es la capital nacional del trekking y la escalada. Las agujas de granito del Fitz Roy y el Cerro Torre se elevan sobre un paisaje de bosques y lagos que no tiene equivalente en el mundo. El granito cristalino de la región ofrece posibilidades de escalada de todos los niveles, desde los sectores más accesibles para quienes visitan por primera vez hasta algunas de las rutas más comprometidas del alpinismo mundial.',
    destacado: 'Fitz Roy, Cerro Torre, Aguja Poincenot',
    temporada: 'Noviembre a marzo',
    nivel: 'Todos los niveles · Alta montaña',
  },
  {
    id: 'bariloche',
    region: 'Patagonia Andina',
    name: 'Bariloche y el Parque Nacional Nahuel Huapi',
    image: '/images/entornos.png',
    imageAlt: 'Lago Nahuel Huapi rodeado de montañas boscosas en Bariloche',
    desc: 'La región de Bariloche combina un paisaje de lagos, bosques y volcanes con una infraestructura de escalada bien desarrollada. Los sectores locales ofrecen desde escalada deportiva en roca basáltica hasta ascensiones alpinas en los cerros nevados del Parque Nacional. La comunidad de escalada de Bariloche es de las más activas del país, con un importante desarrollo de sectores de boulder.',
    destacado: 'Cerro Catedral, Sector El Filo, sectores de boulder del valle',
    temporada: 'Todo el año (verano para roca, invierno para hielo)',
    nivel: 'Todos los niveles',
  },
  {
    id: 'mendoza',
    region: 'Cuyo',
    name: 'Mendoza y la cordillera central',
    image: '/images/boulder.png',
    imageAlt: 'Escalador en sector deportivo de caliza mendocina',
    desc: 'La provincia de Mendoza concentra algunos de los mejores sectores de escalada deportiva del país, en su mayoría sobre formaciones calizas con texturas y relieves que permiten la escalada técnica de alta dificultad. El Aconcagua —con sus 6.962 metros— es el objetivo de alta montaña más emblemático, pero los valles mendocinos tienen sectores deportivos con una densidad y calidad de rutas comparable a los mejores destinos internacionales.',
    destacado: 'Sector Los Arenales, Valle del Río Blanco, Aconcagua',
    temporada: 'Primavera, otoño (verano para alta montaña)',
    nivel: 'Deportiva avanzada · Alta montaña',
  },
  {
    id: 'san-juan',
    region: 'Cuyo Norte',
    name: 'San Juan y los Andes sanjuaninos',
    image: '/images/historia.png',
    imageAlt: 'Paisaje árido de alta montaña en los Andes de San Juan',
    desc: 'La provincia de San Juan ofrece una combinación única de alta montaña árida, formaciones volcánicas y sectores de escalada en roca con características distintas a las del granito patagónico o la caliza mendocina. El Mercedario y otros gigantes del norte de los Andes sanjuaninos son objetivos de alta montaña menos conocidos pero igualmente exigentes.',
    destacado: 'Cerro Mercedario, Sectores del Valle de Calingasta',
    temporada: 'Primavera, verano austral',
    nivel: 'Intermedio · Alta montaña',
  },
  {
    id: 'cordoba',
    region: 'Sierras Centrales',
    name: 'Córdoba y las Sierras Grandes',
    image: '/images/tecnica.png',
    imageAlt: 'Escalador en boulders graníticos de las sierras cordobesas',
    desc: 'Las sierras de Córdoba han visto un crecimiento sostenido de la comunidad de escalada en los últimos años. Los boulders graníticos dispersos en los valles serranos y los sectores deportivos en formaciones cuarcíticas ofrecen una alternativa accesible para la numerosa comunidad de escaladores de la región central del país.',
    destacado: 'Sector Cóndor, Boulders de Achala, Sector Los Gigantes',
    temporada: 'Todo el año (evitar verano por calor)',
    nivel: 'Principiantes y nivel intermedio',
  },
]

export default function EntornosPage() {
  return (
    <>
      <PageHero
        eyebrow="Entornos"
        title="Dónde escalar en Argentina"
        subtitle="De la Patagonia a las Sierras Centrales: un mapa de los entornos naturales de la escalada argentina."
        image="/images/entornos.png"
        imageAlt="Vista aérea del paisaje patagónico con lagos y montañas"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                Argentina tiene una de las ofertas de escalada más diversas de América
                del Sur. La extensión del territorio y la variedad geológica crean
                entornos radicalmente distintos entre sí.
              </p>
            </SectionReveal>
            <SectionReveal className="lg:col-span-5" delay={0.1}>
              <p className="text-base text-[#8a7a65] leading-relaxed pt-2">
                Desde el granito patagónico de fama mundial hasta las calizas mendocinas
                y los boulders graníticos de las sierras centrales, cada región tiene
                su propia identidad, sus propias técnicas y su propia comunidad de escaladores.
              </p>
            </SectionReveal>
          </div>

          {/* Entornos */}
          <div className="flex flex-col gap-24 md:gap-32">
            {entornos.map((e, i) => (
              <section key={e.id} id={e.id} aria-labelledby={`h-${e.id}`}>
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start`}>
                  <SectionReveal
                    className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                    direction={i % 2 === 0 ? 'left' : 'right'}
                  >
                    <div className="relative h-72 md:h-[360px] overflow-hidden">
                      <Image
                        src={e.image}
                        alt={e.imageAlt}
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/50 to-transparent" />
                    </div>
                  </SectionReveal>

                  <div className={`lg:col-span-7 flex flex-col gap-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <SectionReveal>
                      <span className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540]">
                        {e.region}
                      </span>
                    </SectionReveal>
                    <SectionReveal delay={0.05}>
                      <h2
                        id={`h-${e.id}`}
                        className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-[#ede4d3] leading-tight text-balance"
                      >
                        {e.name}
                      </h2>
                    </SectionReveal>
                    <SectionReveal delay={0.1}>
                      <p className="text-base text-[#8a7a65] leading-relaxed">{e.desc}</p>
                    </SectionReveal>
                    <SectionReveal delay={0.15}>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#1a1814]">
                        {[
                          { label: 'Destacado', val: e.destacado },
                          { label: 'Temporada', val: e.temporada },
                          { label: 'Nivel', val: e.nivel },
                        ].map((d) => (
                          <div key={d.label}>
                            <p className="text-[10px] tracking-[0.25em] uppercase text-[#4a4540] mb-1">
                              {d.label}
                            </p>
                            <p className="text-sm text-[#8a7a65]">{d.val}</p>
                          </div>
                        ))}
                      </div>
                    </SectionReveal>
                  </div>
                </div>
                {i < entornos.length - 1 && (
                  <div className="mt-16 h-px bg-[#1a1814]" />
                )}
              </section>
            ))}
          </div>

          {/* Nav */}
          <SectionReveal>
            <div className="mt-24 flex flex-wrap gap-6">
              {[
                { label: 'Historia', href: '/historia' },
                { label: 'Curiosidades', href: '/curiosidades' },
                { label: 'Blog', href: '/blog' },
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
