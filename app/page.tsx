import { HomeHero } from '@/components/home/HomeHero'
import { HomeIntro } from '@/components/home/HomeIntro'
import { HomeTipos } from '@/components/home/HomeTipos'
import { HomeEntornos } from '@/components/home/HomeEntornos'
import { HomeBlog } from '@/components/home/HomeBlog'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Argentina Escalada — El arte de ascender',
  description:
    'Portal educativo sobre escalada en roca en Argentina. Descubrí técnicas, historia, entornos naturales y cultura de la escalada en las montañas argentinas.',
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeTipos />
      <HomeEntornos />
      <HomeBlog />
    </>
  )
}
