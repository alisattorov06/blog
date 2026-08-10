import './Hero.css'
import { profile } from '../data/content'
import { MagneticLink } from './MagneticButton'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { useRef } from 'react'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 80])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const mediaX = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <section id="top" className="hero" ref={ref}>
      <div className="hero__mesh" aria-hidden />

      <motion.div className="hero__media" style={{ x: mediaX, opacity: fade }}>
        <div className="hero__media-glow" aria-hidden />
        <img
          src="/alixon_portrait.svg"
          alt=""
          className="hero__portrait"
          aria-hidden
        />
        <div className="hero__media-shade" aria-hidden />
      </motion.div>

      <motion.div className="hero__content container" style={{ y, opacity: fade }}>
        <motion.p
          className="hero__kicker"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Full-Stack · AI Product Builder
        </motion.p>

        <motion.h1
          className="hero__brand"
          initial={{ opacity: 0, y: 36, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__brand-line">Alixon</span>
          <span className="hero__brand-line hero__brand-line--accent">Sattorov</span>
        </motion.h1>

        <motion.p
          className="hero__lead"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Real muammolarni AI va web texnologiyalar bilan yechaman — foydali
          mahsulotlar uchun.
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.65 }}
        >
          <MagneticLink href="#projects" className="neo-btn neo-btn--primary focus-ring">
            Loyihalar
            <ArrowDownRight size={18} />
          </MagneticLink>
          <MagneticLink href="#contact" className="neo-btn focus-ring">
            Bog'lanish
          </MagneticLink>
        </motion.div>
      </motion.div>

      <a href="#about" className="hero__scroll focus-ring" aria-label="Pastga scroll">
        <span />
      </a>

      <span className="sr-only">{profile.name} — {profile.role}</span>
    </section>
  )
}
