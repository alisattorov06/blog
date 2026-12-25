import { lazy, Suspense, useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Hackathon } from './components/Hackathon'
import { Projects } from './components/Projects'
import { Certificates } from './components/Certificates'
import { Journey } from './components/Journey'
import { Gallery } from './components/Gallery'
import { Blog } from './components/Blog'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/ScrollProgress'

// The lid's etched lettering is drawn to a canvas, so its fonts must be ready first.
const Scene = lazy(async () => {
  const [scene] = await Promise.all([
    import('./three/Scene'),
    Promise.allSettled(['700 40px "Big Shoulders"', '600 40px Onest'].map((f) => document.fonts.load(f))),
  ])
  return scene
})

export default function App() {
  const still = !!useReducedMotion()
  // The scene is browser-only; the prerendered HTML leaves it out.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <>
      <a href="#about" className="skip-link">Asosiy matnga o'tish</a>
      {mounted && (
        <Suspense>
          <Scene still={still} />
        </Suspense>
      )}
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Hackathon />
        <Projects />
        <Certificates />
        <Journey />
        <Gallery />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
