import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Técnicas y entrenamiento',
  description:
    'Las técnicas fundamentales de la escalada en roca y principios del entrenamiento específico para escaladores.',
}

const tecnicas = [
  {
    title: 'Lectura de vías',
    body: 'Antes de tocar la roca, los escaladores aprenden a observar la ruta desde abajo. Identifican los agarres, los reposos, los pasos más difíciles y la secuencia óptima de movimientos. Esta habilidad, llamada "lectura de vía", reduce el gasto energético y aumenta las posibilidades de éxito.',
  },
  {
    title: 'Posición de cadera',
    body: 'El centro de gravedad del escalador debe mantenerse lo más pegado posible a la pared. Alejar la cadera aumenta la carga sobre los brazos y acelera la fatiga. Las técnicas de bandera y la rotación de cadera permiten acercar el cuerpo a la roca en movimientos que de otra manera serían imposibles.',
  },
  {
    title: 'Pie quieto',
    body: 'Colocar el pie con precisión y mantenerlo firme en el apoyo es uno de los principios básicos de la técnica. Un pie bien colocado libera energía en los brazos. Los escaladores con buen pie pueden ascender rutas de alta dificultad con menor gasto de fuerza que quienes descuidan este aspecto.',
  },
  {
    title: 'Respiración y reposo',
    body: 'Encontrar los puntos de reposo en una vía y aprovecharlos para recuperar los antebrazos es tan importante como la técnica de movimiento. La respiración consciente durante el reposo —expiraciones largas y controladas— acelera la recuperación muscular y estabiliza el sistema nervioso.',
  },
  {
    title: 'Técnica de grieta',
    body: 'Las fisuras en la roca se escalan mediante técnicas de inserción y torsión. Según el ancho de la grieta se usan los dedos, la mano, el puño o el cuerpo entero. Es una especialidad técnica con su propio lenguaje y su propia curva de aprendizaje, especialmente relevante en el granito patagónico.',
  },
  {
    title: 'Dinámica',
    body: 'Los movimientos dinámicos —saltos controlados hacia agarres— se utilizan cuando el alcance estático es insuficiente. El timing es crítico: el agarre debe tomarse en el punto exacto del arco de movimiento donde la velocidad es cero. Es una habilidad que requiere práctica específica.',
  },
]

const entrenamientoItems = [
  {
    category: 'Fuerza de dedos',
    desc: 'El trabajo en fingerboard con protocolos de suspensión controlada es la herramienta más específica para desarrollar la fuerza de los tendones flexores. La progresión debe ser gradual para evitar lesiones de polea.',
  },
  {
    category: 'Resistencia de antebrazos',
    desc: 'Circuitos en la pared de entrenamiento, con rutas continuas de dificultad moderada durante 20-40 minutos, desarrollan la capacidad aeróbica específica de la escalada. El objetivo es poder mantener el nivel de rendimiento durante toda una sesión en roca.',
  },
  {
    category: 'Potencia',
    desc: 'El campus board y los ejercicios de movimientos dinámicos explosivos desarrollan la potencia necesaria para los pasos más difíciles. Este componente solo debe trabajarse cuando la base de fuerza tendinal está consolidada.',
  },
  {
    category: 'Flexibilidad',
    desc: 'La apertura de cadera y la flexibilidad de isquiotibiales permiten ejecutar apoyos de pie altos y posiciones de cadera que son inaccesibles para un cuerpo rígido. La escalada misma desarrolla cierta flexibilidad, pero el trabajo específico acelera el proceso.',
  },
]

export default function TecnicasPage() {
  return (
    <>
      <PageHero
        eyebrow="Técnica"
        title="Técnicas y entrenamiento"
        subtitle="El ascenso vertical es una conversación entre el cuerpo y la roca. Conocer sus principios cambia todo."
        image="/images/tecnica.png"
        imageAlt="Escalador en forma técnica perfecta sobre pared vertical"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                La escalada tiene un componente técnico que no es reemplazable por
                la fuerza bruta. Un escalador técnicamente sólido puede superar
                rutas que a uno más fuerte pero menos preciso le resultarían inaccesibles.
              </p>
            </SectionReveal>
            <SectionReveal className="lg:col-span-5" delay={0.1}>
              <p className="text-base text-[#8a7a65] leading-relaxed pt-2">
                El entrenamiento en escalada tiene dos dimensiones paralelas: la
                técnica de movimiento —cómo se mueve el cuerpo en la roca— y el
                acondicionamiento físico específico —la fuerza, la resistencia y la
                potencia necesarias para ejecutar esos movimientos. Ambas dimensiones
                son inseparables en el escalador completo.
              </p>
            </SectionReveal>
          </div>

          {/* Técnicas grid */}
          <SectionReveal>
            <h2 className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-12">
              — Técnicas fundamentales
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#2a2620] mb-24">
            {tecnicas.map((t, i) => (
              <SectionReveal key={t.title} delay={i * 0.05}>
                <div className="bg-[#0f0e0c] p-8 h-full">
                  <h3 className="font-serif text-xl font-light text-[#d97236] mb-4">
                    {t.title}
                  </h3>
                  <p className="text-sm text-[#6b6560] leading-relaxed">{t.body}</p>
                </div>
              </SectionReveal>
            ))}
          </div>

          {/* Entrenamiento section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-5">
              <div className="relative h-80 md:h-[500px] overflow-hidden">
                <Image
                  src="/images/equipamiento.png"
                  alt="Equipamiento de entrenamiento para escalada"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/60 to-transparent" />
              </div>
            </SectionReveal>

            <div className="lg:col-span-7 flex flex-col gap-8">
              <SectionReveal>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-[#ede4d3]">
                  Componentes del entrenamiento
                </h2>
                <p className="mt-5 text-base text-[#8a7a65] leading-relaxed">
                  El entrenamiento específico para la escalada tiene particularidades
                  que lo diferencian de otros deportes. La fragilidad de los tejidos
                  conectivos de los dedos exige una progresión muy conservadora,
                  especialmente en las primeras etapas de formación.
                </p>
              </SectionReveal>

              {entrenamientoItems.map((item, i) => (
                <SectionReveal key={item.category} delay={0.1 + i * 0.07}>
                  <div className="border-l-2 border-[#d97236]/30 pl-6">
                    <h3 className="font-serif text-lg text-[#d4c5aa] mb-2">{item.category}</h3>
                    <p className="text-sm text-[#6b6560] leading-relaxed">{item.desc}</p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Principle callout */}
          <SectionReveal>
            <div className="border border-[#2a2620] p-8 md:p-12 mb-16">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-6">
                — Principio fundamental
              </p>
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                &ldquo;Entrená más fácil de lo que creés que necesitás, más tiempo del
                que creés que tenés paciencia, y más consistente de lo que la motivación
                del momento te pide.&rdquo;
              </p>
              <p className="mt-6 text-sm text-[#4a4540]">
                Principio general del entrenamiento de tendones en escalada
              </p>
            </div>
          </SectionReveal>

          {/* Navigation */}
          <SectionReveal>
            <div className="flex flex-wrap gap-6">
              {[
                { label: 'Seguridad', href: '/seguridad' },
                { label: 'Equipamiento', href: '/equipamiento' },
                { label: 'Guía para principiantes', href: '/guia-principiantes' },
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
