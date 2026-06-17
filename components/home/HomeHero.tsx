'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function HomeHero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-end overflow-hidden"
      aria-label="Sección principal"
    >
      {/* Parallax background image */}
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <Image
          src="/images/hero-escalada.png"
          alt="Escalador ascendiendo una pared de granito en la Patagonia argentina"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c] via-[#0f0e0c]/30 to-[#0f0e0c]/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0e0c]/80 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[#0f0e0c]/20" />
      </motion.div>

      {/* Vertical text label */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <div className="w-px h-16 bg-[#3d3830]" />
        <p
          className="text-[9px] tracking-[0.4em] uppercase text-[#4a4540]"
          style={{ writingMode: 'vertical-rl' }}
        >
          Patagonia Argentina
        </p>
        <div className="w-px h-16 bg-[#3d3830]" />
      </div>

      {/* Main content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pb-20 md:pb-28 w-full"
      >
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[10px] tracking-[0.5em] uppercase text-[#d97236] mb-6"
        >
          Argentina · Escalada en Roca
        </motion.p>

        <div className="flex flex-col gap-0 overflow-hidden">
          {['El arte', 'de ascender'].map((line, i) => (
            <div key={line} className="overflow-hidden">
              <motion.h1
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-[clamp(3rem,9vw,8rem)] font-light text-[#ede4d3] leading-none tracking-tight"
              >
                {line}
              </motion.h1>
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 max-w-md text-base md:text-lg text-[#8a7a65] leading-relaxed"
        >
          La roca, la cuerda y el vacío. Un portal educativo sobre la escalada
          en las montañas argentinas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-10 flex items-center gap-8"
        >
          <Link
            href="/que-es-la-escalada"
            className="group flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#ede4d3] hover:text-[#d97236] transition-colors duration-300"
          >
            <span className="w-8 h-px bg-[#d97236] group-hover:w-12 transition-all duration-300" />
            Comenzar
          </Link>
          <Link
            href="/guia-principiantes"
            className="text-[11px] tracking-[0.25em] uppercase text-[#4a4540] hover:text-[#8a7a65] transition-colors duration-300"
          >
            Guía para principiantes
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown className="size-4 text-[#4a4540]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
