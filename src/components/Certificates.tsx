import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { certificates } from '../data/content'
import { dwell } from '../dwell'
import { Lightbox } from './Lightbox'

const categories = ['Barchasi', ...new Set(certificates.map((c) => c.category))]
const STEP = 40 // degrees between neighbours, nine cards per turn
const RISE = 60 // px each card sits below the previous one

export function Certificates() {
  const [category, setCategory] = useState(categories[0])
  const [active, setActive] = useState(0)
  const [opened, setOpened] = useState(certificates[0])
  const ref = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const reduce = useReducedMotion()

  const list = category === categories[0] ? certificates : certificates.filter((c) => c.category === category)
  const last = list.length - 1
  const current = list[Math.min(active, last)]

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const position = useTransform(scrollYProgress, (p) => dwell(p, last))
  const smooth = useSpring(position, { stiffness: 90, damping: 22, mass: 0.6 })
  const transform = useTransform(
    smooth,
    (p) => `translateZ(calc(var(--r) * -1)) translateY(${-p * RISE}px) rotateY(${-p * STEP}deg)`,
  )
  useMotionValueEvent(smooth, 'change', (p) => setActive(Math.max(0, Math.min(last, Math.round(p)))))

  function scrollToCard(i: number) {
    const el = ref.current!
    const top = el.getBoundingClientRect().top + scrollY
    scrollTo({ top: top + (i / Math.max(1, last)) * (el.offsetHeight - innerHeight), behavior: 'instant' })
  }

  return (
    <section
      id="certs"
      className={`certs ${reduce ? 'certs--flat' : ''}`}
      ref={ref}
      style={reduce ? undefined : { height: `${100 + last * 13}vh` }}
     
    >
      <div className="certs__pin">
        <div className="wrap certs__head">
          <h2>{certificates.length} ta sertifikat</h2>
          <div className="certs__filters" role="group" aria-label="Sertifikat yo'nalishi">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={c === category}
                onClick={() => {
                  setCategory(c)
                  setActive(0)
                  if (!reduce) scrollToCard(0)
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="certs__space">
          <motion.ul className="certs__helix" style={reduce ? undefined : { transform }}>
            {list.map((c, i) => (
              <li
                key={c.id}
                className={i === active ? 'is-active' : ''}
                style={
                  reduce ? undefined : { transform: `translate(-50%, -50%) rotateY(${i * STEP}deg) translateY(${i * RISE}px) translateZ(var(--r))` }
                }
              >
                <button
                  type="button"
                  aria-label={`${c.title}, ${c.issuer}`}
                  onFocus={(e) => {
                    if (!reduce && e.currentTarget.matches(':focus-visible')) scrollToCard(i)
                  }}
                  onClick={() => {
                    setOpened(c)
                    dialog.current!.showModal()
                  }}
                >
                  <img src={`/certificates/${c.id}.webp`} alt="" loading="lazy" decoding="async" />
                </button>
              </li>
            ))}
          </motion.ul>
        </div>

        {!reduce && (
          <div className="wrap certs__now">
            <p className="certs__title">{current.title}</p>
            <p>{current.issuer}</p>
          </div>
        )}
      </div>

      <Lightbox
        ref={dialog}
        src={`/certificates/${opened.id}.webp`}
        title={opened.title}
        note={opened.issuer}
        pdf={`/certificates/${opened.id}.pdf`}
      />
    </section>
  )
}
