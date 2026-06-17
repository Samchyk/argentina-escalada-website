'use client'

import { useState } from 'react'

export function ContactForm() {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '', acepta: false })
  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const e: Record<string, string> = {}
    if (!form.nombre.trim()) e.nombre = 'El nombre es requerido.'
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      e.email = 'Ingresá un email válido.'
    if (!form.mensaje.trim() || form.mensaje.length < 10)
      e.mensaje = 'El mensaje debe tener al menos 10 caracteres.'
    if (!form.acepta) e.acepta = 'Debés aceptar la política de privacidad.'
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setFormState('sending')
    setTimeout(() => {
      setFormState('sent')
      setForm({ nombre: '', email: '', mensaje: '', acepta: false })
    }, 1200)
  }

  if (formState === 'sent') {
    return (
      <div className="border border-[#2a2620] p-10 flex flex-col gap-4 items-start">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#d97236]">
          Mensaje enviado
        </p>
        <p className="font-serif text-2xl font-light text-[#d4c5aa]">
          Gracias por escribirnos.
        </p>
        <p className="text-sm text-[#6b6560] leading-relaxed">
          Recibimos tu mensaje y te responderemos en los próximos días.
        </p>
        <button
          onClick={() => setFormState('idle')}
          className="mt-4 text-[11px] tracking-[0.25em] uppercase text-[#4a4540] hover:text-[#d97236] transition-colors duration-300"
        >
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      {/* Nombre */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="nombre"
          className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540]"
        >
          Nombre
        </label>
        <input
          id="nombre"
          type="text"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? 'err-nombre' : undefined}
          className="bg-[#1a1814] border border-[#2a2620] focus:border-[#d97236] text-[#ede4d3] px-4 py-3 text-sm outline-none transition-colors duration-200 placeholder:text-[#3d3830]"
          placeholder="Tu nombre"
        />
        {errors.nombre && (
          <p id="err-nombre" className="text-xs text-[#d97236]" role="alert">
            {errors.nombre}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="email"
          className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540]"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'err-email' : undefined}
          className="bg-[#1a1814] border border-[#2a2620] focus:border-[#d97236] text-[#ede4d3] px-4 py-3 text-sm outline-none transition-colors duration-200 placeholder:text-[#3d3830]"
          placeholder="tu@email.com"
        />
        {errors.email && (
          <p id="err-email" className="text-xs text-[#d97236]" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      {/* Mensaje */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="mensaje"
          className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540]"
        >
          Mensaje
        </label>
        <textarea
          id="mensaje"
          rows={5}
          value={form.mensaje}
          onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
          aria-invalid={!!errors.mensaje}
          aria-describedby={errors.mensaje ? 'err-mensaje' : undefined}
          className="bg-[#1a1814] border border-[#2a2620] focus:border-[#d97236] text-[#ede4d3] px-4 py-3 text-sm outline-none transition-colors duration-200 resize-none placeholder:text-[#3d3830]"
          placeholder="Tu mensaje..."
        />
        {errors.mensaje && (
          <p id="err-mensaje" className="text-xs text-[#d97236]" role="alert">
            {errors.mensaje}
          </p>
        )}
      </div>

      {/* Privacy checkbox */}
      <div className="flex items-start gap-3">
        <input
          id="acepta"
          type="checkbox"
          checked={form.acepta}
          onChange={(e) => setForm({ ...form, acepta: e.target.checked })}
          aria-invalid={!!errors.acepta}
          aria-describedby={errors.acepta ? 'err-acepta' : undefined}
          className="mt-1 size-4 accent-[#d97236] shrink-0"
        />
        <div className="flex flex-col gap-1">
          <label htmlFor="acepta" className="text-sm text-[#6b6560] leading-relaxed">
            Acepto la{' '}
            <a
              href="/privacidad"
              className="text-[#d4c5aa] underline underline-offset-2 hover:text-[#d97236] transition-colors"
            >
              política de privacidad
            </a>{' '}
            de este sitio.
          </label>
          {errors.acepta && (
            <p id="err-acepta" className="text-xs text-[#d97236]" role="alert">
              {errors.acepta}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={formState === 'sending'}
        className="self-start bg-[#d97236] text-[#0f0e0c] text-[11px] tracking-[0.25em] uppercase px-8 py-3.5 hover:bg-[#e8935a] transition-colors duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {formState === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
      </button>
    </form>
  )
}
