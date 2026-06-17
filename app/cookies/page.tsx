import { SectionReveal } from '@/components/ui/SectionReveal'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política de cookies',
  description: 'Política de cookies de Argentina Escalada.',
}

const tiposCookies = [
  {
    tipo: 'Cookies técnicas',
    necesarias: true,
    desc: 'Son imprescindibles para el funcionamiento básico del sitio. Incluyen cookies de sesión y las que permiten recordar preferencias esenciales como la aceptación del aviso de cookies. No pueden desactivarse.',
    ejemplos: 'ae-cookies-accepted (preferencia de cookies, 1 año)',
  },
  {
    tipo: 'Cookies analíticas',
    necesarias: false,
    desc: 'Nos permiten comprender cómo los usuarios interactúan con el sitio: qué páginas visitan más, cuánto tiempo permanecen, desde qué dispositivos acceden. Esta información se utiliza de manera agregada y anónima para mejorar el sitio.',
    ejemplos: 'Google Analytics (_ga, _gid) si el usuario acepta',
  },
]

const sections = [
  {
    title: '¿Qué son las cookies?',
    body: 'Las cookies son pequeños archivos de texto que los sitios web almacenan en el navegador del usuario cuando éste los visita. Permiten que el sitio recuerde información sobre la visita, como el idioma de preferencia o si el usuario ha aceptado el uso de cookies.',
  },
  {
    title: '¿Cómo gestionar las cookies?',
    body: 'El usuario puede configurar su navegador para bloquear o eliminar las cookies en cualquier momento. Tenga en cuenta que bloquear todas las cookies puede afectar el funcionamiento del sitio. La mayoría de los navegadores modernos permiten gestionar las cookies desde su configuración de privacidad.',
  },
  {
    title: '¿Cómo eliminar las cookies?',
    body: 'Para eliminar las cookies ya almacenadas, el usuario puede acceder a la configuración de privacidad de su navegador y borrar los datos de navegación. También puede hacerlo a través de las herramientas de desarrollo del navegador. La eliminación de cookies no impide que el sitio funcione, aunque puede requerir que el usuario vuelva a establecer algunas preferencias.',
  },
  {
    title: 'Actualizaciones de esta política',
    body: 'Esta política de cookies puede actualizarse para reflejar cambios en el uso de cookies en el sitio o para cumplir con nuevas normativas. La fecha de última actualización se indica en esta página.',
  },
]

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-[#0f0e0c] pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <SectionReveal className="mb-16">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-4">
            — Legal
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-light text-[#ede4d3]">
            Política de cookies
          </h1>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 flex flex-col gap-0">

            {/* Intro */}
            <SectionReveal>
              <div className="py-8 border-b border-[#1a1814]">
                <p className="text-base text-[#6b6560] leading-relaxed">
                  Argentina Escalada utiliza cookies en su sitio web. Esta política
                  explica qué cookies utilizamos, para qué las usamos y cómo el
                  usuario puede gestionarlas.
                </p>
              </div>
            </SectionReveal>

            {/* Tipos de cookies */}
            <SectionReveal>
              <div className="py-8 border-b border-[#1a1814]">
                <h2 className="font-serif text-xl font-light text-[#d4c5aa] mb-8">
                  Tipos de cookies que utilizamos
                </h2>
                <div className="flex flex-col gap-6">
                  {tiposCookies.map((c) => (
                    <div key={c.tipo} className="border border-[#2a2620] p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className="font-serif text-lg font-light text-[#d97236]">{c.tipo}</h3>
                        <span
                          className={`text-[10px] tracking-[0.25em] uppercase px-2.5 py-1 ${
                            c.necesarias
                              ? 'bg-[#1a1814] text-[#6b6560]'
                              : 'bg-[#d97236]/10 text-[#d97236]'
                          }`}
                        >
                          {c.necesarias ? 'Siempre activas' : 'Requieren consentimiento'}
                        </span>
                      </div>
                      <p className="text-sm text-[#6b6560] leading-relaxed mb-3">{c.desc}</p>
                      <p className="text-xs text-[#4a4540]">
                        <span className="text-[#3d3830]">Ejemplos: </span>
                        {c.ejemplos}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            {/* Other sections */}
            {sections.map((s, i) => (
              <SectionReveal key={s.title} delay={i * 0.04}>
                <div className="py-8 border-b border-[#1a1814]">
                  <h2 className="font-serif text-xl font-light text-[#d4c5aa] mb-4">{s.title}</h2>
                  <p className="text-base text-[#6b6560] leading-relaxed">{s.body}</p>
                </div>
              </SectionReveal>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <SectionReveal direction="right">
              <div className="border border-[#2a2620] p-6 sticky top-24">
                <p className="text-[10px] tracking-[0.35em] uppercase text-[#4a4540] mb-5">
                  — Relacionado
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    { label: 'Política de privacidad', href: '/privacidad' },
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
                <div className="mt-8 pt-6 border-t border-[#1a1814]">
                  <p className="text-xs text-[#3d3830] leading-relaxed">
                    Para gestionar las cookies técnicas (aviso de cookies), podés borrar
                    el almacenamiento local del navegador en este dominio.
                  </p>
                </div>
              </div>
            </SectionReveal>
          </aside>
        </div>
      </div>
    </div>
  )
}
