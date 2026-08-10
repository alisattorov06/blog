import './Nav.css'
import { MagneticLink } from './MagneticButton'
import { Menu, X, FileDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const links = [
  { href: '#about', label: 'Men haqimda' },
  { href: '#skills', label: 'Ko\'nikmalar' },
  { href: '#projects', label: 'Loyihalar' },
  { href: '#journey', label: 'Yo\'l' },
  { href: '#certs', label: 'Sertifikatlar' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Aloqa' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner container">
          <a href="#top" className="nav__brand focus-ring">
            <span className="nav__logo" aria-hidden>
              AS
            </span>
            <span className="nav__name">
              Alixon<span>Sattorov</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Asosiy navigatsiya">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav__link focus-ring">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <MagneticLink
              href="/sattorov_cv.pdf"
              className="neo-btn neo-btn--primary focus-ring nav__cv"
              download
              target="_blank"
              rel="noreferrer"
            >
              <FileDown size={16} />
              CV
            </MagneticLink>
            <button
              className="nav__burger neo-sm focus-ring"
              aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="nav-sheet__panel glass"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            >
              <div className="nav-sheet__handle" />
              <p className="nav-sheet__title">Navigatsiya</p>
              <ul>
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <a
                      href={l.href}
                      className="nav-sheet__link focus-ring"
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href="/sattorov_cv.pdf"
                className="neo-btn neo-btn--primary focus-ring"
                download
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
              >
                <FileDown size={16} />
                CV yuklab olish
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
