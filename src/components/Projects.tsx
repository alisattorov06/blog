import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/content'
import { MagneticLink } from './MagneticButton'

export function Projects() {
  const project = projects[0]
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const on = reduce ? 0 : 1
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [48 * on, 0])
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-22 * on, -8 * on, 6 * on])
  const z = useTransform(scrollYProgress, [0, 0.5], [-420 * on, 0])
  const phoneY = useTransform(scrollYProgress, [0, 0.5, 1], [260 * on, 0, -70 * on])

  return (
    <section id="projects" className="project" data-shot="project">
      <div className="wrap">
        <div className="project__head">
          <h2>
            <img src={project.logo} alt="" width="219" height="256" />
            {project.name}
          </h2>
          <p>{project.description}</p>
        </div>
        <div className="project__stage" ref={ref}>
          <motion.div className="project__rig" style={{ rotateX, rotateY, z }}>
            <img className="project__desktop" src="/quizlab-desktop.webp" alt="QuizLab bosh sahifasi" width="1440" height="900" loading="lazy" />
            <motion.img
              className="project__phone"
              style={{ y: phoneY, z: 110 }}
              src="/quizlab-mobile.webp"
              alt="QuizLab telefonda"
              width="390"
              height="844"
              loading="lazy"
            />
          </motion.div>
        </div>
        <div className="project__foot">
          <ul>
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <MagneticLink href={project.url} target="_blank" rel="noreferrer" className="btn btn--solid">
            QuizLab saytini ochish <ArrowUpRight size={18} aria-hidden />
          </MagneticLink>
        </div>
      </div>
    </section>
  )
}
