import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Journey } from './components/Journey'
import { Certificates } from './components/Certificates'
import { Blog } from './components/Blog'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollProgress'
import { MagneticLink } from './components/MagneticButton'
import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function App() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certificates />
        <Blog />
        <Contact />
      </main>
      <Footer />

      {showTop && (
        <MagneticLink
          href="#top"
          className="neo-btn focus-ring fab-top"
          aria-label="Yuqoriga qaytish"
          strength={0.4}
        >
          <ArrowUp size={18} />
        </MagneticLink>
      )}
    </>
  )
}
