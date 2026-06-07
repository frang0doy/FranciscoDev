import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { Projects } from '@/components/projects'
import { About } from '@/components/about'
import { Tools } from '@/components/tools'
import { Contact, Footer } from '@/components/contact'
import { PreloaderWrapper } from '@/components/preloader-wrapper'
import { CustomCursor } from '@/components/custom-cursor'

export default function Page() {
  return (
    <>
      <PreloaderWrapper />
      <CustomCursor />

      <main style={{ background: '#080808' }}>
        <SiteNav />
        <Hero />
        <Services />
        <Projects />
        <About />
        <Tools />
        <Contact />
        <Footer />
      </main>
    </>
  )
}