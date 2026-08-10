import './Projects.css'
import { projects } from '../data/content'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { MagneticLink } from './MagneticButton'
import { ExternalLink, Layers } from 'lucide-react'

export function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Loyihalar</p>
          <h2 className="section-title">Ishlab chiqqan mahsulotlar</h2>
          <p className="section-lead">
            Real foydalanuvchilar uchun ishlaydigan platformalar — ta'limdan HR
            texnologiyalarigacha.
          </p>
        </Reveal>

        <Stagger className="projects__grid">
          {projects.map((p, i) => (
            <StaggerItem key={p.id} className={`projects__card neo-lg ${i % 2 ? 'projects__card--alt' : ''}`}>
              <div className="projects__top">
                <div className="projects__logo neo-sm">
                  <img src={p.logo} alt={`${p.name} logo`} />
                </div>
                <div>
                  <span className="projects__year">{p.year}</span>
                  <h3>{p.name}</h3>
                </div>
              </div>

              <p className="projects__desc">{p.description}</p>

              <ul className="projects__features">
                {p.features.map((f) => (
                  <li key={f} className="chip chip--inset">
                    <Layers size={12} />
                    {f}
                  </li>
                ))}
              </ul>

              <MagneticLink
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="neo-btn neo-btn--primary focus-ring projects__link"
              >
                Saytga o'tish
                <ExternalLink size={16} />
              </MagneticLink>

              <div
                className="projects__glow"
                style={{ background: `radial-gradient(circle, ${p.accent}33, transparent 70%)` }}
                aria-hidden
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
