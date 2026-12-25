import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { timeline } from '../data/content'

function Entry({ item }: { item: (typeof timeline)[number] }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.6'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -75, 0])

  return (
    <li ref={ref}>
      <motion.div className="journey__row" style={{ rotateX }}>
        <span className="journey__year">{item.year}</span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </motion.div>
    </li>
  )
}

export function Journey() {
  return (
    <section id="journey" className="journey paper">
      <div className="wrap">
        <h2>Bosib o'tgan yo'lim</h2>
        <ol>
          {timeline.map((item) => (
            <Entry key={item.title} item={item} />
          ))}
        </ol>
      </div>
    </section>
  )
}
