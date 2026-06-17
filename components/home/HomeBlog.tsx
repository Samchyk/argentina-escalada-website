import Link from 'next/link'
import { SectionReveal } from '@/components/ui/SectionReveal'
import { blogPosts } from '@/lib/blog-data'

export function HomeBlog() {
  const featured = blogPosts.slice(0, 3)

  return (
    <section className="bg-[#1a1814] py-24 md:py-36 border-t border-[#2a2620]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <SectionReveal>
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#4a4540] mb-4">
                — Blog
              </p>
              <h2 className="font-serif text-[clamp(2rem,4.5vw,4rem)] font-light text-[#ede4d3] leading-tight">
                Lecturas sobre escalada
              </h2>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <Link
              href="/blog"
              className="inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#d97236] hover:text-[#e8935a] transition-colors duration-300 group shrink-0"
            >
              Ver todos los artículos
              <span className="w-6 h-px bg-current group-hover:w-10 transition-all duration-300" />
            </Link>
          </SectionReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2a2620]">
          {featured.map((post, i) => (
            <SectionReveal key={post.slug} delay={i * 0.1}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block bg-[#1a1814] p-8 md:p-10 h-full hover:bg-[#1f1d18] transition-colors duration-300"
              >
                <span className="text-[9px] tracking-[0.4em] uppercase text-[#4a4540] group-hover:text-[#d97236] transition-colors">
                  {post.category}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-light text-[#d4c5aa] mt-4 mb-4 leading-snug group-hover:text-[#ede4d3] transition-colors duration-300 text-balance">
                  {post.title}
                </h3>
                <p className="text-sm text-[#4a4540] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#d97236] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="w-4 h-px bg-current" />
                  Leer más
                </div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
