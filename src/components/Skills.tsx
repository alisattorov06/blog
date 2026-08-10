import './Skills.css'
import { skills } from '../data/content'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { Braces, Server, Database, Cloud, Bot, type LucideIcon } from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  Frontend: Braces,
  Backend: Server,
  Database: Database,
  DevOps: Cloud,
  AI: Bot,
}

const labels: Record<string, string> = {
  Frontend: 'Frontend',
  Backend: 'Backend',
  Database: "Ma'lumotlar bazasi",
  DevOps: 'DevOps & Deployment',
  AI: 'AI & Automation',
}

const levels: Record<string, number> = {
  Frontend: 88,
  Backend: 92,
  Database: 84,
  DevOps: 80,
  AI: 90,
}

export function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Texnik ko'nikmalar</p>
          <h2 className="section-title">Stack va vositalar</h2>
          <p className="section-lead">
            Frontend dan deploymentgacha — AI integratsiyasi bilan to'liq mahsulot
            qurish uchun kerakli texnik asos.
          </p>
        </Reveal>

        <Stagger className="skills__grid">
          {Object.entries(skills).map(([key, items]) => {
            const Icon = icons[key] ?? Braces
            const percent = levels[key] ?? 85
            return (
              <StaggerItem key={key} className="skills__card neo">
                <div className="skills__head">
                  <span className="skills__icon">
                    <Icon size={18} />
                  </span>
                  <h3>{labels[key] ?? key}</h3>
                </div>
                <ul className="skills__list">
                  {items.map((item) => (
                    <li key={item}>
                      <span className="skills__dot" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="skills__bar neo-in">
                  <div
                    className="skills__fill"
                    style={{ width: `${percent}%` }}
                    role="progressbar"
                    aria-valuenow={percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${labels[key]} darajasi`}
                  />
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
