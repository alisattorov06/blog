import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#about', label: 'Men haqimda' },
  { href: '#skills', label: "Ko'nikmalar" },
  { href: '#hackathon', label: 'Hackathon' },
  { href: '#projects', label: 'Loyiha' },
  { href: '#certs', label: 'Sertifikatlar' },
  { href: '#journey', label: "Yo'l" },
  { href: '#gallery', label: 'Galereya' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Aloqa' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`nav ${open ? 'is-open' : ''}`}>
      <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
        <img src="/favicon.svg" alt="" width="34" height="34" />
        Alixon Sattorov
      </a>
      <nav id="menu" className="nav__links" aria-label="Asosiy navigatsiya">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="/sattorov_cv.pdf" className="nav__cv" target="_blank" rel="noreferrer">
          CV ochish
        </a>
      </nav>
      <button
        type="button"
        className="nav__burger"
        aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  )
}
