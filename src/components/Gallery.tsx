import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { gallery } from '../data/content'
import { dwell } from '../dwell'
import { Lightbox } from './Lightbox'

type Photo = (typeof gallery)[number]
const src = (p: Photo) => `/gallery/alixon-sattorov-${p.id}.webp`
const GAP = 1050 // px of depth between photos

function Frame({ photo, i, depth, onOpen, onFocus }: { photo: Photo; i: number; depth: MotionValue<number>; onOpen: () => void; onFocus: () => void }) {
  const side = i % 2 ? 1 : -1
  const z = useTransform(depth, (d) => d - i * GAP)
  const transform = useTransform(
    z,
    (v) => `translate(-50%, -50%) translate3d(calc(var(--sx) * ${side}), calc(var(--sy) * ${side}), ${v}px) rotateY(${side * -16}deg)`,
  )
  // Emerges from the dark, then dissolves just before reaching the viewer.
  const opacity = useTransform(z, [-3400, -1500, 120, 420], [0, 1, 1, 0])
  const caption = useTransform(z, [-420, -60], [0, 1])
  const visibility = useTransform(opacity, (o) => (o < 0.02 ? 'hidden' : 'visible'))

  return (
    <motion.button type="button" className="gallery__frame" style={{ transform, opacity, visibility }} onClick={onOpen} onFocus={onFocus}>
      <img src={src(photo)} alt={photo.title} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
      <motion.span style={{ opacity: caption }}>{photo.title}</motion.span>
    </motion.button>
  )
}

export function Gallery() {
  const [opened, setOpened] = useState<Photo>(gallery[0])
  const ref = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const depth = useSpring(
    useTransform(scrollYProgress, (p) => dwell(p, gallery.length - 1) * GAP),
    { stiffness: 110, damping: 26, mass: 0.5 },
  )

  function open(p: Photo) {
    setOpened(p)
    dialog.current!.showModal()
  }

  return (
    <section
      id="gallery"
      className={`gallery ${reduce ? 'gallery--flat' : ''}`}
      ref={ref}
      style={reduce ? undefined : { height: `${100 + (gallery.length - 1) * 45}vh` }}
    >
      <div className="gallery__pin">
        <h2 className="wrap">Galereya</h2>
        <div className="gallery__space">
          {gallery.map((p, i) =>
            reduce ? (
              <button key={p.id} type="button" className="gallery__frame" onClick={() => open(p)}>
                <img src={src(p)} alt={p.title} width={p.width} height={p.height} loading="lazy" />
                <span>{p.title}</span>
              </button>
            ) : (
              <Frame
                key={p.id}
                photo={p}
                i={i}
                depth={depth}
                onOpen={() => open(p)}
                onFocus={() => {
                  if (!document.activeElement?.matches(':focus-visible')) return
                  const el = ref.current!
                  scrollTo({
                    top: el.getBoundingClientRect().top + scrollY + (i / (gallery.length - 1)) * (el.offsetHeight - innerHeight),
                    behavior: 'instant',
                  })
                }}
              />
            ),
          )}
        </div>
      </div>
      <Lightbox ref={dialog} src={src(opened)} title={opened.title} />
    </section>
  )
}
