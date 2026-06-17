'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Qué es', href: '/que-es-la-escalada' },
  { label: 'Tipos', href: '/tipos-de-escalada' },
  { label: 'Técnicas', href: '/tecnicas-y-entrenamiento' },
  { label: 'Historia', href: '/historia' },
  { label: 'Seguridad', href: '/seguridad' },
  { label: 'Equipamiento', href: '/equipamiento' },
  { label: 'Entornos', href: '/entornos' },
  { label: 'Blog', href: '/blog' },
  { label: 'Nosotros', href: '/nosotros' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-[#0f0e0c]/95 backdrop-blur-md border-b border-[#3d3830]/50'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Wordmark */}
            <Link
              href="/"
              className="flex items-baseline gap-2 group"
              aria-label="Argentina Escalada — Inicio"
            >
              <span className="font-serif text-2xl md:text-3xl font-light tracking-wider text-[#ede4d3] group-hover:text-[#d97236] transition-colors duration-300">
                Argentinaescalada
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-[11px] tracking-[0.15em] uppercase transition-colors duration-300 link-line',
                    pathname === item.href || pathname.startsWith(item.href + '/')
                      ? 'text-[#d97236]'
                      : 'text-[#8a7a65] hover:text-[#ede4d3]'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 text-[#8a7a65] hover:text-[#ede4d3] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-[#0f0e0c] flex flex-col lg:hidden transition-all duration-500',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        aria-hidden={!menuOpen}
      >
        <div className="flex-1 flex flex-col justify-center px-8 pt-24 pb-12">
          <nav className="flex flex-col gap-2" aria-label="Menú móvil">
            {navItems.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-serif text-4xl font-light py-3 border-b border-[#2a2620] transition-all duration-300',
                  'hover:text-[#d97236] hover:pl-4',
                  pathname === item.href ? 'text-[#d97236]' : 'text-[#ede4d3]',
                  menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                )}
                style={{ transitionDelay: menuOpen ? `${i * 50}ms` : '0ms' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="px-8 pb-10">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540]">
            argentinaescalada.com
          </p>
        </div>
      </div>
    </>
  )
}
