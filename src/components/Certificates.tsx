import './Certificates.css'
import { certificates } from '../data/content'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { Award, FileText } from 'lucide-react'
import { useMemo, useState } from 'react'

const categories = ['Barchasi', 'AI', 'Startup', 'Google', 'Academic', 'Marketing'] as const

export function Certificates() {
  const [active, setActive] = useState<(typeof categories)[number]>('Barchasi')

  const filtered = useMemo(
    () =>
      active === 'Barchasi'
        ? certificates
        : certificates.filter((c) => c.category === active),
    [active],
  )

  return (
    <section id="certs" className="section certs">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Sertifikatlar</p>
          <h2 className="section-title">{certificates.length}+ tasdiqlangan kurs</h2>
          <p className="section-lead">
            AI, startup, Google workspace va akademik yo'nalishlardagi sertifikatlar —
            PDF ko'rinishida ochiladi.
          </p>
        </Reveal>

        <Reveal className="certs__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`certs__filter focus-ring ${active === cat ? 'is-active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <Stagger className="certs__grid" key={active}>
          {filtered.map((c) => (
            <StaggerItem key={c.file}>
              <a
                href={c.file}
                target="_blank"
                rel="noreferrer"
                className="certs__card neo focus-ring"
              >
                <span className="certs__badge">
                  <Award size={16} />
                  {c.category}
                </span>
                <h3>{c.title}</h3>
                <span className="certs__open">
                  <FileText size={14} />
                  PDF ochish
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
