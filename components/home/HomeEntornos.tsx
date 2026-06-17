import Link from 'next/link'
import Image from 'next/image'
import { SectionReveal } from '@/components/ui/SectionReveal'

export function HomeEntornos() {
  return (
    <section className="relative bg-[#0f0e0c] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Full-width image with text overlay — asymmetric */}
        <SectionReveal>
          <div className="relative h-[60vh] md:h-[75vh] overflow-hidden">
            <Image
              src="/images/patagonia.png"
              alt="Torres de granito en la Patagonia argentina con lago glacial"
              fill
              className="object-cover transition-transform duration-[2s] hover:scale-105"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f0e0c] via-[#0f0e0c]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/70 via-transparent to-transparent" />

            {/* Text positioned asymmetrically */}
            <div className="absolute inset-0 flex items-end">
              <div className="p-8 md:p-14 max-w-2xl">
                <p className="text-[10px] tracking-[0.4em] uppercase text-[#d97236] mb-4">
                  — Entornos naturales
                </p>
                <h2 className="font-serif text-[clamp(2rem,5vw,4.5rem)] font-light text-[#ede4d3] leading-tight text-balance">
                  La roca como paisaje
                </h2>
                <p className="mt-5 text-base text-[#8a7a65] leading-relaxed max-w-md">
                  De las agujas de El Chaltén a las laderas mendocinas, Argentina
                  reúne algunos de los entornos de escalada más espectaculares del planeta.
                </p>
                <Link
                  href="/entornos"
                  className="inline-flex items-center gap-3 mt-8 text-[11px] tracking-[0.25em] uppercase text-[#d97236] hover:text-[#e8935a] transition-colors duration-300 group"
                >
                  <span className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300" />
                  Explorar entornos
                </Link>
              </div>
            </div>

            {/* Top-right label */}
            <div className="absolute top-8 right-8 hidden md:block">
              <p className="text-[9px] tracking-[0.4em] uppercase text-[#3d3830]">
                Patagonia · Andes · Cuyo
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Three small cards below */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: 'El Chaltén',
              region: 'Santa Cruz',
              desc: 'Capital del trekking y la escalada de alta montaña, con el Cerro Torre y el Fitz Roy.',
            },
            {
              name: 'Bariloche',
              region: 'Río Negro',
              desc: 'Sectores de granito de primer nivel en el corazón de la cordillera patagónica.',
            },
            {
              name: 'Mendoza',
              region: 'Cuyo',
              desc: 'La región con mayor concentración de vías equipadas del país, con acceso al Aconcagua.',
            },
          ].map((loc, i) => (
            <SectionReveal key={loc.name} delay={0.1 + i * 0.1}>
              <div className="bg-[#1a1814] p-6 md:p-8 border border-[#2a2620] hover:border-[#3d3830] transition-colors duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-serif text-xl text-[#d4c5aa]">{loc.name}</h3>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540] mt-1">
                      {loc.region}
                    </p>
                  </div>
                  <span className="text-[10px] text-[#3d3830]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-sm text-[#6b6560] leading-relaxed">{loc.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
