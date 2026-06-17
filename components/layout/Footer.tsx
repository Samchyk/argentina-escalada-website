import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const footerSections = [
  {
    title: "Explorar",
    links: [
      { label: "Qué es la escalada", href: "/que-es-la-escalada" },
      { label: "Tipos de escalada", href: "/tipos-de-escalada" },
      { label: "Técnicas y entrenamiento", href: "/tecnicas-y-entrenamiento" },
      { label: "Historia en Argentina", href: "/historia" },
    ],
  },
  {
    title: "Aprender",
    links: [
      { label: "Seguridad y preparación", href: "/seguridad" },
      { label: "Equipamiento", href: "/equipamiento" },
      { label: "Guía para principiantes", href: "/guia-principiantes" },
      { label: "Curiosidades", href: "/curiosidades" },
    ],
  },
  {
    title: "Descubrir",
    links: [
      { label: "Entornos naturales", href: "/entornos" },
      { label: "Blog", href: "/blog" },
      { label: "Nosotros", href: "/nosotros" },
      { label: "Contacto", href: "/nosotros#contacto" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Política de privacidad", href: "/privacidad" },
      { label: "Política de cookies", href: "/cookies" },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[#1a1814] border-t border-[#2a2620]"
      role="contentinfo"
    >
      {/* Top marquee strip */}
      <div className="overflow-hidden border-b border-[#2a2620] py-3">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="mx-6 text-[10px] tracking-[0.4em] uppercase text-[#3d3830]"
            >
              Escalada en Roca · Patagonia · Andes · Bariloche · El Chaltén ·
              Mendoza
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1 flex flex-col gap-5">
            <Link href="/" aria-label="Argentina Escalada — Inicio">
              <span className="font-serif text-3xl font-light text-[#ede4d3] leading-none tracking-wide">
                Argentinaescalada
              </span>
            </Link>

            <p className="text-sm text-[#4a4540] leading-relaxed max-w-[180px]">
              Portal educativo sobre la escalada en roca en la Argentina.
            </p>
            <a
              href="mailto:info@argentinaescalada.com"
              className="text-xs text-[#8a7a65] hover:text-[#d97236] transition-colors duration-300 link-line mt-2"
            >
              info@argentinaescalada.com
            </a>
          </div>

          {/* Nav sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-4">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#4a4540] font-medium">
                {section.title}
              </p>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#6b6560] hover:text-[#d4c5aa] transition-colors duration-300 link-line"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-12 bg-[#2a2620]" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[11px] text-[#3d3830] tracking-wide">
            &copy; {currentYear} Argentina Escalada. Todos los derechos
            reservados.
          </p>
          <p className="text-[11px] text-[#3d3830] tracking-wide">
            Contenido educativo e informativo únicamente.
          </p>
        </div>
      </div>
    </footer>
  );
}
