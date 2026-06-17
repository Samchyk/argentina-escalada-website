import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import { blogPosts } from '@/lib/blog-data'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Artículos sobre escalada en roca en Argentina: técnica, historia, psicología, entornos y cultura de la escalada.',
}

export default function BlogPage() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Escalada en profundidad"
        subtitle="Artículos sobre técnica, historia, psicología y cultura de la escalada en Argentina."
        image="/images/blog-hero.png"
        imageAlt="Silueta de escalador en cima contra cielo anaranjado al atardecer"
      />

      <section className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Featured post */}
          <SectionReveal className="mb-16 md:mb-20">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#2a2620] hover:border-[#3d3830] transition-colors duration-300"
            >
              <div className="lg:col-span-7 p-8 md:p-12 flex flex-col gap-5 justify-center">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] tracking-[0.35em] uppercase text-[#d97236]">
                    {featured.category}
                  </span>
                  <span className="w-px h-3 bg-[#2a2620]" />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#4a4540]">
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-light text-[#ede4d3] leading-tight text-balance group-hover:text-[#d97236] transition-colors duration-500">
                  {featured.title}
                </h2>
                <p className="text-base text-[#6b6560] leading-relaxed">{featured.excerpt}</p>
                <span className="flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#d97236] mt-2">
                  <span className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300" />
                  Leer artículo
                </span>
              </div>
              <div className="lg:col-span-5 bg-[#1a1814] min-h-48 flex items-center justify-center p-10">
                <span className="font-serif text-8xl md:text-9xl font-light text-[#2a2620] select-none">
                  01
                </span>
              </div>
            </Link>
          </SectionReveal>

          {/* Grid */}
          <SectionReveal>
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-10">
              — Todos los artículos
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1a1814]">
            {rest.map((post, i) => (
              <SectionReveal key={post.slug} delay={Math.floor(i / 3) * 0.06 + (i % 3) * 0.04}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group bg-[#0f0e0c] p-8 flex flex-col gap-4 h-full hover:bg-[#0d0c0a] transition-colors duration-300"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-[#d97236]">
                      {post.category}
                    </span>
                    <span className="w-px h-3 bg-[#1a1814]" />
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#3d3830]">
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl font-light text-[#d4c5aa] leading-snug text-balance group-hover:text-[#ede4d3] transition-colors duration-300 flex-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#4a4540] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#3d3830] group-hover:text-[#d97236] transition-colors duration-300 mt-2">
                    Leer →
                  </span>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
