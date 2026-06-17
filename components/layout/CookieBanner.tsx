'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('ae-cookies-accepted')
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('ae-cookies-accepted', 'true')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('ae-cookies-accepted', 'false')
    setVisible(false)
  }

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      aria-live="polite"
      className={cn(
        'fixed bottom-0 left-0 right-0 z-50 transition-all duration-500',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      )}
    >
      <div className="bg-[#1a1814] border-t border-[#3d3830] px-6 md:px-10 lg:px-16 py-5">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
          <p className="text-sm text-[#8a7a65] leading-relaxed flex-1">
            Utilizamos cookies para mejorar tu experiencia de navegación.{' '}
            <Link
              href="/cookies"
              className="text-[#d4c5aa] underline underline-offset-2 hover:text-[#d97236] transition-colors"
            >
              Política de cookies
            </Link>{' '}
            ·{' '}
            <Link
              href="/privacidad"
              className="text-[#d4c5aa] underline underline-offset-2 hover:text-[#d97236] transition-colors"
            >
              Privacidad
            </Link>
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={decline}
              className="text-[11px] tracking-[0.15em] uppercase text-[#4a4540] hover:text-[#8a7a65] transition-colors duration-300"
            >
              Rechazar
            </button>
            <button
              onClick={accept}
              className="text-[11px] tracking-[0.15em] uppercase bg-[#d97236] text-[#0f0e0c] px-5 py-2.5 hover:bg-[#e8935a] transition-colors duration-300 font-medium"
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
