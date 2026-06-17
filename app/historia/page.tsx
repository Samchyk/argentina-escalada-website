import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Historia de la escalada en Argentina',
  description:
    'El recorrido histórico de la escalada en Argentina: desde las primeras ascensiones andinas hasta la comunidad actual.',
}

const hitos = [
  {
    year: '1897',
    title: 'Primera ascensión del Aconcagua',
    body: 'Matthias Zurbriggen llega a la cima del Aconcagua, la montaña más alta del hemisferio occidental, marcando el inicio de la historia del montañismo organizado en Argentina. La expedición partió de Mendoza y abrió el camino a décadas de exploraciones en los Andes.',
  },
  {
    year: '1952',
    title: 'Primera ascensión del Fitz Roy',
    body: 'Lionel Terray y Guido Magnone, de la expedición francesa, coronan el Fitz Roy en El Chaltén. La ascensión es considerada una de las más importantes del alpinismo mundial del siglo XX. La pared de granito del Fitz Roy se convierte en símbolo de la escalada patagónica.',
  },
  {
    year: '1974',
    title: 'Primeras expediciones nacionales a la Patagonia',
    body: 'Escaladores argentinos comienzan a organizar expediciones propias a las agujas patagónicas. El conocimiento acumulado del terreno y las condiciones locales empieza a dar forma a un estilo nacional de alpinismo, menos mediatizado que las grandes expediciones europeas.',
  },
  {
    year: '1985',
    title: 'Apertura de los primeros sectores deportivos',
    body: 'La escalada deportiva llega a Argentina con la instalación de los primeros sectores equipados en Mendoza y San Juan. Los seguros fijos permiten que una nueva generación de escaladores explore el rendimiento técnico sin la necesidad de dominar el tradicional.',
  },
  {
    year: '1990s',
    title: 'Consolidación de la comunidad',
    body: 'La escalada argentina vive una expansión sostenida. Las primeras federaciones provinciales se organizan, se multiplican los sectores equipados, y los escaladores nacionales comienzan a participar en competencias internacionales. Bariloche, Mendoza y el área metropolitana se convierten en focos de actividad.',
  },
  {
    year: '2010s',
    title: 'Era del boulder y los gimnasios',
    body: 'Los rocódromos urbanos proliferan en las principales ciudades del país. El boulder atrae a una nueva generación de practicantes más jóvenes y urbanos. La escalada entra en los juegos olímpicos de Tokio 2020, dándole una visibilidad inédita a nivel global y nacional.',
  },
  {
    year: 'Hoy',
    title: 'Una comunidad en crecimiento',
    body: 'Argentina cuenta con una comunidad de escalada activa en todo el territorio. Nuevos sectores se desarrollan cada año, los escaladores argentinos participan en expediciones internacionales, y la disciplina sigue creciendo tanto en el formato competitivo como en la práctica recreativa y el alpinismo de largo aliento.',
  },
]

export default function HistoriaPage() {
  return (
    <>
      <PageHero
        eyebrow="Historia"
        title="La escalada en Argentina"
        subtitle="Un recorrido por los momentos y personas que forjaron la historia del ascenso vertical en estas tierras."
        image="/images/historia.png"
        imageAlt="Montañistas pioneros en los Andes argentinos, imagen histórica"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                La historia de la escalada en Argentina está escrita en las paredes de
                sus montañas: el granito patagónico, la roca volcánica andina, los
                paredones calizos de Mendoza.
              </p>
            </SectionReveal>
            <SectionReveal className="lg:col-span-5" delay={0.1}>
              <p className="text-base text-[#8a7a65] leading-relaxed pt-2">
                Desde las primeras ascensiones andinas a fines del siglo XIX hasta
                la comunidad de escalada contemporánea, esta historia combina la
                épica de las expediciones pioneras con el crecimiento silencioso de
                una práctica que se expandió desde las élites del alpinismo hasta
                los barrios urbanos con sus rocódromos y sus comunidades.
              </p>
            </SectionReveal>
          </div>

          {/* Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            {/* Image column */}
            <SectionReveal className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start" direction="left">
              <div className="relative h-64 md:h-80 lg:h-[500px] overflow-hidden">
                <Image
                  src="/images/patagonia.png"
                  alt="Paisaje patagónico con agujas de granito"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/70 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs text-[#8a7a65] leading-relaxed">
                    Las agujas de la Patagonia siguen siendo uno de los objetivos
                    más buscados del alpinismo mundial.
                  </p>
                </div>
              </div>
            </SectionReveal>

            {/* Timeline entries */}
            <div className="lg:col-span-8 flex flex-col">
              {hitos.map((hito, i) => (
                <SectionReveal key={hito.year} delay={i * 0.06}>
                  <div className="flex gap-8 py-8 border-b border-[#1a1814] group">
                    <div className="shrink-0 w-16">
                      <span className="font-serif text-sm text-[#d97236] leading-none">
                        {hito.year}
                      </span>
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="font-serif text-xl md:text-2xl font-light text-[#d4c5aa] group-hover:text-[#ede4d3] transition-colors duration-300">
                        {hito.title}
                      </h3>
                      <p className="text-sm text-[#6b6560] leading-relaxed">{hito.body}</p>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Figures section */}
          <SectionReveal>
            <div className="border border-[#2a2620] p-8 md:p-12 mb-16">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-6">
                — Figuras destacadas
              </p>
              <p className="font-serif text-xl md:text-2xl font-light text-[#d4c5aa] leading-relaxed text-balance mb-6">
                La historia de la escalada argentina incluye alpinistas que dejaron huella
                tanto en las paredes nacionales como en destinos internacionales.
              </p>
              <p className="text-base text-[#8a7a65] leading-relaxed">
                Exploradores, alpinistas, escaladores deportivos y boulderers que, cada uno
                en su época y su estilo, contribuyeron a escribir esta historia. Sus ascensiones,
                primeras repeticiones y aperturas de nuevas vías son parte del patrimonio
                cultural de la escalada argentina.
              </p>
            </div>
          </SectionReveal>

          {/* Nav */}
          <SectionReveal>
            <div className="flex flex-wrap gap-6">
              {[
                { label: 'Entornos naturales', href: '/entornos' },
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
