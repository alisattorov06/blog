import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { hackathon as h } from '../data/content'

export function Hackathon() {
  const ref = useRef<HTMLDivElement>(null)
  const on = useReducedMotion() ? 0 : 1
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotateX = useTransform(scrollYProgress, [0, 0.45], [38 * on, 0])
  const scale = useTransform(scrollYProgress, [0, 0.45], [1 - 0.24 * on, 1])
  const portraitY = useTransform(scrollYProgress, [0, 0.5, 1], [220 * on, 0, -110 * on])
  const placeX = useTransform(scrollYProgress, [0, 0.45], [`${-14 * on}%`, '0%'])

  return (
    <section id="hackathon" className="hack">
      <div className="wrap" ref={ref}>
        <h2>
          <motion.span className="hack__place" style={{ x: placeX }}>{h.place}</motion.span>
          <span className="hack__event">{h.event}</span>
        </h2>
        <div className="hack__stage">
          <motion.img
            className="hack__photo"
            style={{ rotateX, scale }}
            src="/gallery/alixon-sattorov-hackathon-sahna.webp"
            alt="Alixon Sattorov va jamoasi National AI Hackathon sahnasida 3-o'rin sertifikati bilan"
            width="1280"
            height="853"
            loading="lazy"
          />
          <motion.img
            className="hack__portrait"
            style={{ y: portraitY }}
            src="/gallery/alixon-sattorov-hackathon-portret.webp"
            alt="Alixon Sattorov National AI Hackathon'da"
            width="745"
            height="1200"
            loading="lazy"
          />
        </div>
        <div className="hack__foot">
          <p>{h.text}</p>
          <dl>
            <div><dt>Mukofot</dt><dd>{h.prize}</dd></div>
            <div><dt>Sana</dt><dd>{h.date}</dd></div>
            <div><dt>Joy</dt><dd>{h.venue}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  )
}
