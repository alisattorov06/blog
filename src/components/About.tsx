import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { profile } from '../data/content'
import { Reveal } from './Reveal'

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = profile.about[3].split(' ')

  return (
    <section id="about" className="about" data-shot="about">
      <div className="wrap about__text">
        <h2 className="sr-only">Men haqimda</h2>
        <p className="about__statement" ref={ref}>
          {reduce
            ? profile.about[3]
            : words.map((w, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {w}
                </Word>
              ))}
        </p>
        <Reveal className="about__more">
          <p>{profile.about[1]}</p>
          <p>{profile.about[2]}</p>
        </Reveal>
        <Reveal>
          <ul className="about__values" aria-label="Qadriyatlarim">
            {profile.values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
