import { blogPosts } from '@/lib/blog-data'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/ui/PageHero'
import { SectionReveal } from '@/components/ui/SectionReveal'
import Link from 'next/link'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) notFound()

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3)
  const paragraphs = post.content.trim().split(/\n\n+/)

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        image="/images/blog-hero.png"
        imageAlt={`Ilustración de artículo: ${post.title}`}
      />

      <article className="bg-[#0f0e0c] py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">

          {/* Meta bar */}
          <SectionReveal>
            <div className="flex items-center gap-6 mb-16 pb-6 border-b border-[#1a1814]">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#d97236]">
                {post.category}
              </span>
              <span className="w-px h-3 bg-[#2a2620]" />
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#4a4540]">
                {post.readTime} de lectura
              </span>
            </div>
          </SectionReveal>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-8">
              {paragraphs.map((para, i) => (
                <SectionReveal key={i} delay={i * 0.04}>
                  <p
                    className={`leading-relaxed mb-6 ${
                      i === 0
                        ? 'font-serif text-xl md:text-2xl font-light text-[#d4c5aa]'
                        : 'text-base text-[#8a7a65]'
                    }`}
                  >
                    {para}
                  </p>
                </SectionReveal>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-8">
              <SectionReveal direction="right">
                <div className="border border-[#2a2620] p-6 sticky top-24">
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#4a4540] mb-5">
                    — Más artículos
                  </p>
                  <div className="flex flex-col gap-0">
                    {related.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/blog/${r.slug}`}
                        className="group py-4 border-b border-[#1a1814] last:border-0"
                      >
                        <p className="text-[10px] tracking-[0.25em] uppercase text-[#3d3830] mb-2">
                          {r.category}
                        </p>
                        <p className="text-sm font-serif text-[#6b6560] leading-snug group-hover:text-[#d97236] transition-colors duration-300">
                          {r.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/blog"
                    className="block mt-6 text-[10px] tracking-[0.3em] uppercase text-[#4a4540] hover:text-[#d97236] transition-colors duration-300"
                  >
                    Ver todos los artículos →
                  </Link>
                </div>
              </SectionReveal>
            </aside>
          </div>

          {/* Back to blog */}
          <SectionReveal>
            <div className="mt-20 pt-10 border-t border-[#1a1814]">
              <Link
                href="/blog"
                className="group flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase text-[#4a4540] hover:text-[#d97236] transition-colors duration-300"
              >
                <span className="rotate-180 inline-block group-hover:-translate-x-1 transition-transform duration-300">
                  →
                </span>
                Volver al Blog
              </Link>
            </div>
          </SectionReveal>
        </div>
      </article>
    </>
  )
}
