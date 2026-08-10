import './Footer.css'
import { Github, Linkedin, Send, Instagram } from 'lucide-react'

const socials = [
  { href: 'https://github.com/alisattorov06', icon: Github, label: 'GitHub' },
  {
    href: 'https://www.linkedin.com/in/alixon-sattorov-195470358',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  { href: 'https://t.me/sattorov_aliy', icon: Send, label: 'Telegram' },
  { href: 'https://instagram.com/sattorov_alixan', icon: Instagram, label: 'Instagram' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner neo">
        <div className="footer__brand">
          <span className="footer__logo">AS</span>
          <div>
            <strong>Alixon Sattorov</strong>
            <p>Sattorov Alixon Sharifxon o&apos;g&apos;li · Full-Stack &amp; AI</p>
          </div>
        </div>

        <div className="footer__socials">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="footer__social neo-sm focus-ring"
              aria-label={s.label}
            >
              <s.icon size={17} />
            </a>
          ))}
        </div>

        <p className="footer__copy">
          © {year} Alixon Sattorov ·{' '}
          <a href="https://blog.myimkon.uz" className="focus-ring">
            blog.myimkon.uz
          </a>
        </p>
      </div>
    </footer>
  )
}
