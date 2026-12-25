import { contacts } from '../data/content'
import { Reveal } from './Reveal'
import { MagneticButton } from './MagneticButton'
import {
  Github,
  Send,
  Phone,
  Mail,
  Instagram,
  Youtube,
  Linkedin,
  type LucideIcon,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'

const iconMap: Record<(typeof contacts)[number]['icon'], LucideIcon> = {
  github: Github,
  telegram: Send,
  phone: Phone,
  email: Mail,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
  twitter: Send,
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.563l-5.14-6.72L5.25 22H2l8.02-9.16L1.5 2h6.75l4.64 6.15L18.244 2Zm-1.15 18h1.81L7.03 3.94H5.09L17.094 20Z" />
    </svg>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const message = String(data.get('message') || '')
    const body = encodeURIComponent(
      `Ism: ${name}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:sattorovalixon06@gmail.com?subject=${encodeURIComponent('Blog orqali murojaat')}&body=${body}`
    setSent(true)
    form.reset()
  }

  return (
    <section id="contact" className="contact" data-shot="contact">
      <div className="wrap contact__grid">
        <Reveal className="contact__main">
          <h2>Birga quramiz</h2>
          <p>Yangi loyiha, hamkorlik yoki g'oyangiz bo'lsa, yozing.</p>
          <form className="contact__form" onSubmit={onSubmit}>
            <label>
              Ism
              <input name="name" type="text" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label className="contact__message">
              Xabar
              <textarea name="message" required rows={3} />
            </label>
            <MagneticButton type="submit" className="btn btn--solid">
              Emailda yuborish <Mail size={18} aria-hidden />
            </MagneticButton>
            {sent && <p role="status">Email dasturingiz ochildi. Xabarni o'sha yerdan yuboring.</p>}
          </form>
        </Reveal>
        <ul className="contact__links">
          {contacts.map((c) => {
            const Icon = c.icon === 'twitter' ? XIcon : iconMap[c.icon]
            const external = c.href.startsWith('http')
            return (
              <li key={c.label}>
                <a href={c.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                  <Icon size={18} />
                  <span>{c.label}</span>
                  <span>{c.value}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
