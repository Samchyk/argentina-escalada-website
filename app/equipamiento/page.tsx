import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Equipamiento de escalada',
  description:
    'Guía completa del equipamiento necesario para la escalada en roca: desde el material de seguridad hasta el calzado específico.',
}

const categorias = [
  {
    id: 'seguridad',
    title: 'Sistema de seguridad',
    items: [
      {
        name: 'Cuerda dinámica',
        desc: 'La cuerda es el elemento central del sistema de seguridad en la escalada. Las cuerdas dinámicas absorben la energía de una caída mediante su elongación. Se miden por diámetro (generalmente entre 9,4 y 10,5 mm para una sola cuerda) y por su resistencia a la caída.',
      },
      {
        name: 'Arnés',
        desc: 'El arnés conecta el cuerpo del escalador a la cuerda a través de su argolla. Debe ajustarse correctamente alrededor de la cintura y los muslos. Los modelos varían en peso y funcionalidad: desde arneses minimalistas para rendimiento hasta modelos con mayor acolchado para largas jornadas.',
      },
      {
        name: 'Dispositivo de aseguramiento',
        desc: 'El asegurador controla la cuerda mediante un dispositivo que añade fricción al sistema. Los tubos (ATC) y los dispositivos asistidos (como el GriGri) son las dos categorías principales. Cada uno tiene características específicas que determinan su uso apropiado.',
      },
      {
        name: 'Mosquetones',
        desc: 'Los mosquetones son los eslabones metálicos que conectan los distintos elementos del sistema. Los mosquetones de seguro tienen un mecanismo de cierre que previene la apertura accidental y se usan en puntos críticos. Los mosquetones de exprés —dos mosquetones unidos por una cinta— conectan la cuerda a los seguros fijos de la pared.',
      },
    ],
  },
  {
    id: 'calzado',
    title: 'Calzado',
    items: [
      {
        name: 'Zapatillas de escalada',
        desc: 'El calzado de escalada tiene suela de goma especial de alta fricción y una forma ajustada que permite sentir los apoyos en la roca con precisión. Los modelos planos son más cómodos para usar durante horas y adecuados para principiantes. Los modelos curvados concentran la fuerza en la punta y son preferidos en rutas de alta dificultad.',
      },
      {
        name: 'Ajuste del calzado',
        desc: 'El nivel de ajuste depende de la modalidad y del nivel del escalador. Para comenzar, un calzado ligeramente ajustado es suficiente. A medida que se avanza en nivel, muchos escaladores optan por modelos más ceñidos para mayor sensibilidad y rendimiento.',
      },
    ],
  },
  {
    id: 'complementos',
    title: 'Complementos',
    items: [
      {
        name: 'Magnesio (chalk)',
        desc: 'El carbonato de magnesio absorbe la humedad de las manos y mejora la fricción sobre los agarres. Se usa en polvo (en una bolsa atada al arnés) o en bloque (que se tritura antes de usar). Su uso está restringido o no recomendado en algunas zonas de escalada para preservar la apariencia de la roca.',
      },
      {
        name: 'Casco',
        desc: 'Imprescindible en escalada tradicional, en alta montaña y en cualquier contexto donde haya riesgo de impacto por caída de piedras o por un golpe durante una caída. En escalada deportiva en paredes compactas su uso es menos universal, pero sigue siendo recomendable especialmente para principiantes.',
      },
      {
        name: 'Cintas exprés',
        desc: 'Las cintas exprés o quickdraws son el material más visible en la pared durante la escalada deportiva. El escalador las engancha a los seguros fijos de la ruta y pasa la cuerda por el mosquetón inferior a medida que asciende. Su longitud varía para minimizar la resistencia de la cuerda en rutas sinuosas.',
      },
    ],
  },
]

export default function EquipamientoPage() {
  return (
    <>
      <PageHero
        eyebrow="Equipamiento"
        title="El material del escalador"
        subtitle="Cada pieza cumple una función precisa. Conocer el material es parte del conocimiento del escalador."
        image="/images/equipamiento.png"
        imageAlt="Equipamiento de escalada dispuesto sobre roca"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                El equipamiento de escalada es la interfaz entre el escalador y el vacío.
                Su calidad, su buen estado y su correcto uso son variables de seguridad.
              </p>
            </SectionReveal>
            <SectionReveal className="lg:col-span-5" delay={0.1}>
              <p className="text-base text-[#8a7a65] leading-relaxed pt-2">
                La industria del equipamiento de escalada está regulada por estándares
                de seguridad internacionales —la certificación UIAA y la normativa CE
                europea— que definen las pruebas a las que debe someterse cada pieza
                de material antes de comercializarse.
              </p>
            </SectionReveal>
          </div>

          {/* Hero image */}
          <SectionReveal className="mb-20">
            <div className="relative h-64 md:h-96 overflow-hidden">
              <Image
                src="/images/seguridad.png"
                alt="Escaladores revisando sistema de seguridad"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0f0e0c]/70 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 md:right-1/2">
                <p className="text-sm text-[#d4c5aa] leading-relaxed font-serif">
                  El sistema de seguridad en la escalada es una cadena: tan fuerte como su
                  eslabón más débil.
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Categories */}
          {categorias.map((cat, ci) => (
            <section key={cat.id} id={cat.id} className="mb-20" aria-labelledby={`h-${cat.id}`}>
              <SectionReveal>
                <h2
                  id={`h-${cat.id}`}
                  className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-10"
                >
                  — {cat.title}
                </h2>
              </SectionReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#2a2620]">
                {cat.items.map((item, i) => (
                  <SectionReveal key={item.name} delay={(ci * 0.1) + i * 0.07}>
                    <div className="bg-[#0f0e0c] p-8 h-full">
                      <h3 className="font-serif text-xl font-light text-[#d97236] mb-4">
                        {item.name}
                      </h3>
                      <p className="text-sm text-[#6b6560] leading-relaxed">{item.desc}</p>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </section>
          ))}

          {/* Lifecycle callout */}
          <SectionReveal>
            <div className="border border-[#2a2620] p-8 md:p-12 mb-16">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-6">
                — Vida útil del material
              </p>
              <p className="font-serif text-xl md:text-2xl font-light text-[#d4c5aa] leading-relaxed mb-6">
                Todo el material de seguridad tiene una vida útil limitada.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { item: 'Cuerda', detail: 'Retirar tras un factor de caída alto, signos de desgaste visible, o uso intensivo durante varios años.' },
                  { item: 'Arnés', detail: 'Reemplazar cada 10 años desde la fabricación, o antes si hay desgaste visible o un impacto severo.' },
                  { item: 'Mosquetones', detail: 'Inspección visual antes de cada uso. Retirar si presentan deformación, corrosión severa o mecanismo de cierre defectuoso.' },
                ].map((m) => (
                  <div key={m.item} className="flex flex-col gap-2">
                    <h4 className="text-sm font-medium text-[#d4c5aa]">{m.item}</h4>
                    <p className="text-sm text-[#6b6560] leading-relaxed">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Nav */}
          <SectionReveal>
            <div className="flex flex-wrap gap-6">
              {[
                { label: 'Seguridad', href: '/seguridad' },
                { label: 'Guía para principiantes', href: '/guia-principiantes' },
                { label: 'Tipos de escalada', href: '/tipos-de-escalada' },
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
