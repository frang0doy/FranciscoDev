import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { Projects } from '@/components/projects'
import { About } from '@/components/about'
import { Tools } from '@/components/tools'
import { Contact, Footer } from '@/components/contact'

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <Hero />
      <Services />
      <Projects />
      <About />
      <Tools />
      <Contact />
      <Footer />
    </main>
  )
}
