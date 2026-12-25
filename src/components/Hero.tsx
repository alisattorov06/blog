import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/content'
import { MagneticLink } from './MagneticButton'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '30%'])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.86])
  const portraitFade = useTransform(scrollYProgress, [0.35, 0.85], [1, 0])
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-45%'])

  return (
    <section id="top" className="hero" ref={ref} data-shot="hero">
      <motion.div className="hero__figure" style={{ y: portraitY, scale: portraitScale, opacity: portraitFade }}>
        <motion.img
          src="/alixon-portrait.webp"
          alt="Alixon Sattorov portreti"
          width="816"
          height="996"
          fetchPriority="high"
          initial={reduce ? false : { opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease }}
        />
      </motion.div>

      <motion.h1 className="hero__name" style={{ y: nameY }} aria-label={profile.name}>
        {profile.name.split(' ').map((word, w) => (
          <span className="hero__word" key={word} aria-hidden>
            {[...word].map((letter, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { y: '105%', rotateX: -80 }}
                animate={{ y: '0%', rotateX: 0 }}
                transition={{ duration: 1.1, delay: 0.25 + (w * 6 + i) * 0.035, ease }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.h1>

      <div className="hero__foot">
        <p>
          Farg'onalik Full-Stack dasturchi. Web platformalar va AI tizimlar quraman. National AI Hackathon'da
          3-o'rin sohibi.
        </p>
        <div className="hero__cta">
          <MagneticLink href="#contact" className="btn btn--solid">
            Bog'lanish <ArrowUpRight size={18} aria-hidden />
          </MagneticLink>
          <MagneticLink href="#skills" className="btn">
            Ko'nikmalarni ko'rish <ArrowDown size={18} aria-hidden />
          </MagneticLink>
        </div>
      </div>
    </section>
  )
}
