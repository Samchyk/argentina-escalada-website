import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Guía para principiantes',
  description:
    'Todo lo que necesitás saber para comenzar a escalar: por dónde empezar, qué aprender primero, qué material necesitás.',
}

const pasos = [
  {
    num: '01',
    title: 'Empezá en un rocódromo',
    body: 'El primer contacto con la escalada debería ser en una pared artificial. Los rocódromos permiten aprender las habilidades básicas en un entorno controlado, con colchonetas, instructores disponibles y la posibilidad de repetir movimientos tantas veces como sea necesario. Las caídas son seguras, la distancia es corta y el foco puede estar completamente en aprender.',
    cta: null,
  },
  {
    num: '02',
    title: 'Tomá clases con un instructor certificado',
    body: 'La escalada tiene una base técnica y de seguridad que no se aprende bien por observación ni por videos. Un instructor certificado puede enseñar los nudos correctamente, transmitir los protocolos de seguridad y detectar errores de técnica antes de que se vuelvan hábitos difíciles de corregir. La inversión en clases iniciales es una de las más importantes que puede hacer un escalador.',
    cta: null,
  },
  {
    num: '03',
    title: 'Aprendé los fundamentos de seguridad',
    body: 'Antes de escalar en roca exterior, el principiante debe dominar: el nudo de encordamiento (figura de ocho + nudo de cierre), el uso correcto del dispositivo de aseguramiento, los comandos de comunicación con el compañero y la verificación cruzada del sistema. Estos fundamentos no se improvisan.',
    cta: { label: 'Seguridad', href: '/seguridad' },
  },
  {
    num: '04',
    title: 'Conocé el equipamiento básico',
    body: 'El equipo mínimo para empezar es accesible: zapatillas de escalada, arnés, magnesio y un dispositivo de aseguramiento. Al comenzar en un rocódromo, muchos de estos elementos pueden alquilarse. A medida que la práctica se regulariza, es conveniente tener el propio material para garantizar el ajuste y el mantenimiento adecuados.',
    cta: { label: 'Equipamiento', href: '/equipamiento' },
  },
  {
    num: '05',
    title: 'Escalá por debajo de tu límite durante los primeros meses',
    body: 'El error más común de los principiantes entusiastas es exigirse demasiado rápido. Los tejidos conectivos de los dedos necesitan meses de adaptación progresiva antes de estar listos para cargas intensas. Escalar rutas cómodas permite desarrollar técnica, economía de movimiento y conciencia corporal, que son la base real del progreso a largo plazo.',
    cta: null,
  },
  {
    num: '06',
    title: 'Conectate con la comunidad local',
    body: 'La escalada es un deporte social. La comunidad local —en el rocódromo, en los sectores de roca exterior, en los encuentros de boulder— es la fuente más valiosa de conocimiento práctico, consejos sobre entornos y compañeros de cuerda. Conectarse con escaladores con más experiencia acelera el aprendizaje y abre el acceso a los mejores sectores de la región.',
    cta: null,
  },
]

const faqs = [
  {
    q: '¿Qué condición física mínima se necesita para empezar a escalar?',
    a: 'No hay una condición física mínima estricta. La escalada es accesible para personas con distintos niveles de forma física, edades y cuerpos. El material de iniciación está diseñado para ser manejable sin una base atlética previa. La condición física específica para la escalada se desarrolla con la práctica misma.',
  },
  {
    q: '¿Es un deporte peligroso?',
    a: 'Toda actividad física tiene riesgos. En la escalada, los riesgos se reducen significativamente con la formación adecuada, el uso correcto del material y el respeto de los protocolos de seguridad. En rocódromos y en escalada deportiva con supervisión, la escalada tiene un perfil de riesgo comparable al de muchos otros deportes.',
  },
  {
    q: '¿A qué edad se puede empezar?',
    a: 'La escalada es practicada por personas desde los 4-5 años hasta la vejez. Existen programas específicos para niños en muchos rocódromos. La única consideración para jóvenes en edad de crecimiento es moderar el trabajo de fuerza de dedos en intensidad, dado que los tendones aún están en desarrollo.',
  },
  {
    q: '¿Cuánto cuesta el equipamiento básico?',
    a: 'El equipamiento básico para escalada deportiva (arnés, zapatillas, magnesio y dispositivo de aseguramiento) tiene un costo de entrada moderado. Al comenzar, la mayoría de los rocódromos ofrecen la posibilidad de alquilar el material, lo que permite probar el deporte antes de invertir en equipamiento propio.',
  },
]

export default function GuiaPrincipiantesPage() {
  return (
    <>
      <PageHero
        eyebrow="Principiantes"
        title="Por dónde empezar"
        subtitle="Todo lo que necesitás saber antes de colocar las manos en la roca por primera vez."
        image="/images/tecnica.png"
        imageAlt="Escalador aprendiendo técnica básica en pared vertical"
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-24">
            <SectionReveal className="lg:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light text-[#d4c5aa] leading-relaxed text-balance">
                La escalada es más accesible de lo que parece desde afuera. El camino
                de principiante es gradual, apasionante y —con la guía correcta— seguro.
              </p>
            </SectionReveal>
            <SectionReveal className="lg:col-span-5" delay={0.1}>
              <p className="text-base text-[#8a7a65] leading-relaxed pt-2">
                Esta guía está pensada para quienes nunca han escalado y quieren entender
                cómo empezar. No reemplaza la enseñanza de un instructor certificado,
                que sigue siendo el camino más seguro y efectivo para aprender los
                fundamentos de la escalada.
              </p>
            </SectionReveal>
          </div>

          {/* Pasos */}
          <SectionReveal>
            <h2 className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-12">
              — Primeros pasos
            </h2>
          </SectionReveal>

          <div className="flex flex-col mb-24">
            {pasos.map((paso, i) => (
              <SectionReveal key={paso.num} delay={i * 0.06}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 py-10 border-b border-[#1a1814]">
                  <div className="md:col-span-1 shrink-0">
                    <span className="font-serif text-3xl font-light text-[#2a2620]">
                      {paso.num}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-2xl font-light text-[#d4c5aa]">
                      {paso.title}
                    </h3>
                  </div>
                  <div className="md:col-span-7 flex flex-col gap-4">
                    <p className="text-base text-[#6b6560] leading-relaxed">{paso.body}</p>
                    {paso.cta && (
                      <Link
                        href={paso.cta.href}
                        className="self-start group flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#d97236] hover:text-[#e8935a] transition-colors duration-300"
                      >
                        <span className="w-4 h-px bg-current group-hover:w-7 transition-all duration-300" />
                        {paso.cta.label}
                      </Link>
                    )}
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>

          {/* Image break */}
          <SectionReveal className="mb-24">
            <div className="relative h-64 md:h-80 overflow-hidden">
              <Image
                src="/images/boulder.png"
                alt="Escalador en bloque de granito en entorno natural"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0f0e0c]/70 to-transparent" />
              <div className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2">
                <p className="font-serif text-3xl md:text-4xl font-light text-[#ede4d3] max-w-xs text-balance">
                  La roca exterior espera cuando estés listo.
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* FAQ */}
          <SectionReveal>
            <h2 className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-12">
              — Preguntas frecuentes
            </h2>
          </SectionReveal>

          <div className="flex flex-col gap-0 mb-20">
            {faqs.map((faq, i) => (
              <SectionReveal key={i} delay={i * 0.06}>
                <div className="py-8 border-b border-[#1a1814]">
                  <h3 className="font-serif text-xl font-light text-[#d4c5aa] mb-4">
                    {faq.q}
                  </h3>
                  <p className="text-base text-[#6b6560] leading-relaxed max-w-3xl">{faq.a}</p>
                </div>
              </SectionReveal>
            ))}
          </div>

          {/* CTA strip */}
          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2a2620]">
              {[
                { label: 'Qué es la escalada', href: '/que-es-la-escalada', desc: 'Fundamentos básicos' },
                { label: 'Equipamiento', href: '/equipamiento', desc: 'El material necesario' },
                { label: 'Seguridad', href: '/seguridad', desc: 'Principios de seguridad' },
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
