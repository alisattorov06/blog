import './About.css'
import { profile } from '../data/content'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { Target, Heart } from 'lucide-react'

export function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal>
          <p className="section-eyebrow">Men haqimda</p>
          <h2 className="section-title">Koddan tashqari — mahsulot fikrlash</h2>
          <p className="section-lead">
            {profile.about[0]} {profile.about[3]}
          </p>
        </Reveal>

        <div className="about__bento">
          <Reveal className="about__story neo-lg">
            <div className="about__story-inner">
              {profile.about.slice(1).map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="about__mission neo">
            <div className="about__icon">
              <Target size={20} />
            </div>
            <h3>Missiyam</h3>
            <p>{profile.mission}</p>
          </Reveal>

          <Reveal delay={0.12} className="about__values neo">
            <div className="about__icon">
              <Heart size={20} />
            </div>
            <h3>Qadriyatlar</h3>
            <Stagger className="about__value-list">
              {profile.values.map((v) => (
                <StaggerItem key={v}>
                  <span className="chip chip--inset">{v}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          <Reveal delay={0.16} className="about__focus neo">
            <h3>Nimalar bilan shug'ullanaman</h3>
            <div className="about__focus-grid">
              {profile.focus.map((f) => (
                <span key={f} className="chip">
                  {f}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
