import { SectionReveal } from '@/components/ui/SectionReveal'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Política de privacidad de Argentina Escalada.',
}

const sections = [
  {
    title: '1. Responsable del tratamiento',
    body: 'Argentina Escalada (en adelante, "el sitio") es responsable del tratamiento de los datos personales que los usuarios proporcionan a través del formulario de contacto disponible en argentinaescalada.com. Para consultas relacionadas con la privacidad, puede contactarse a través del email: info@argentinaescalada.com.',
  },
  {
    title: '2. Datos que recopilamos',
    body: 'El sitio recopila únicamente los datos que el usuario proporciona voluntariamente a través del formulario de contacto: nombre, dirección de correo electrónico y contenido del mensaje. No se recopilan datos de forma automática más allá de los registros técnicos estándar de servidor (dirección IP, navegador, fecha y hora de acceso) que son necesarios para el funcionamiento del sitio.',
  },
  {
    title: '3. Finalidad del tratamiento',
    body: 'Los datos proporcionados a través del formulario de contacto se utilizan exclusivamente para responder a la consulta del usuario. No se utilizan con fines comerciales, no se comparten con terceros y no se usan para el envío de comunicaciones no solicitadas.',
  },
  {
    title: '4. Base legal del tratamiento',
    body: 'El tratamiento de los datos personales se realiza con base en el consentimiento del usuario, que se manifiesta mediante el envío voluntario del formulario de contacto y la aceptación de esta política de privacidad.',
  },
  {
    title: '5. Conservación de los datos',
    body: 'Los datos proporcionados se conservan durante el tiempo necesario para gestionar la consulta y por el período de tiempo que establezca la normativa aplicable. Una vez que la finalidad del tratamiento ha sido cumplida, los datos son eliminados de manera segura.',
  },
  {
    title: '6. Derechos del usuario',
    body: 'El usuario tiene derecho a acceder a sus datos personales, a solicitar su rectificación o supresión, a oponerse al tratamiento y a solicitar la limitación del mismo. Para ejercer estos derechos, puede contactarse a través del email indicado en la sección 1 de esta política.',
  },
  {
    title: '7. Cookies',
    body: 'El sitio utiliza cookies técnicas necesarias para su funcionamiento y, con el consentimiento del usuario, cookies analíticas para comprender cómo se usa el sitio. Para más información, consultá la política de cookies.',
  },
  {
    title: '8. Seguridad',
    body: 'El sitio adopta medidas técnicas y organizativas razonables para proteger los datos personales de los usuarios contra el acceso no autorizado, la pérdida o la alteración. Sin embargo, ninguna transmisión de datos por internet puede garantizarse como completamente segura.',
  },
  {
    title: '9. Modificaciones',
    body: 'Esta política puede actualizarse para reflejar cambios en el funcionamiento del sitio o en la normativa aplicable. La fecha de última actualización se indica al pie de esta página. El uso continuado del sitio después de la publicación de cambios constituye la aceptación de los mismos.',
  },
]

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-[#0f0e0c] pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <SectionReveal className="mb-16">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-4">
            — Legal
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-light text-[#ede4d3]">
            Política de privacidad
          </h1>
        </SectionReveal>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 flex flex-col gap-0">
            {sections.map((s, i) => (
              <SectionReveal key={s.title} delay={i * 0.04}>
                <div className="py-8 border-b border-[#1a1814]">
                  <h2 className="font-serif text-xl font-light text-[#d4c5aa] mb-4">{s.title}</h2>
                  <p className="text-base text-[#6b6560] leading-relaxed">{s.body}</p>
                </div>
              </SectionReveal>
            ))}
          </div>

          {/* Sidebar nav */}
          <aside className="lg:col-span-4">
            <SectionReveal direction="right">
              <div className="border border-[#2a2620] p-6 sticky top-24">
                <p className="text-[10px] tracking-[0.35em] uppercase text-[#4a4540] mb-5">
                  — También te puede interesar
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    { label: 'Política de cookies', href: '/cookies' },
                    { label: 'Contacto', href: '/nosotros#contacto' },
                  ].map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="text-sm text-[#6b6560] hover:text-[#d97236] transition-colors duration-300"
                    >
                      {l.label} →
                    </Link>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </aside>
        </div>
      </div>
    </div>
  )
}
