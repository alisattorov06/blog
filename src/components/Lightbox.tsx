import type { Ref } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

type Props = { ref: Ref<HTMLDialogElement>; src: string; title: string; note?: string; pdf?: string }

/** Native modal; open it with `ref.current.showModal()`. */
export function Lightbox({ ref, src, title, note, pdf }: Props) {
  return (
    <dialog ref={ref} className="lightbox" aria-label={title} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <div>
        <img src={src} alt={title} loading="lazy" />
        <div className="lightbox__bar">
          <p>
            <strong>{title}</strong>
            {note}
          </p>
          {pdf && (
            <a className="btn btn--solid" href={pdf} target="_blank" rel="noreferrer">
              PDF ochish <ArrowUpRight size={18} aria-hidden />
            </a>
          )}
          <button type="button" className="btn" aria-label="Yopish" onClick={(e) => e.currentTarget.closest('dialog')!.close()}>
            <X size={18} />
          </button>
        </div>
      </div>
    </dialog>
  )
}
