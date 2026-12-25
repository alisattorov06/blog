import { skills } from '../data/content'
import { Reveal } from './Reveal'

/** One entry per processor layer, in the same order as `skills`. */
const stages: Record<keyof typeof skills, { title: string; part: string; text: string }> = {
  Frontend: { title: 'Frontend', part: 'Metall qopqoq', text: "Ko'rinadigan qatlam. Foydalanuvchi mahsulotni shu yerdan taniydi." },
  Backend: { title: 'Backend', part: 'Mantiq kristalli', text: "So'rovlarni qabul qiladi, tekshiradi va kerakli joyga uzatadi." },
  Database: { title: "Ma'lumotlar bazasi", part: 'Xotira staklari', text: "Butun tizim tayanadigan joy. Ma'lumot to'g'ri modellangan bo'lsa, qolgani tez ishlaydi." },
  AI: { title: "Sun'iy intellekt", part: 'AI kristall', text: "Qaror shu yerda chiqadi: saralash, test yaratish va avtomatlashtirish." },
  DevOps: { title: 'DevOps', part: 'Asos plata', text: "Tayyor kodni tashqi dunyoga ulaydi va mahsulotni foydalanuvchiga yetkazadi." },
}

export function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 className="sr-only">Ko'nikmalar</h2>
      {(Object.keys(skills) as (keyof typeof skills)[]).map((key, i) => (
        <div className="skills__step" key={key} data-shot={`skill-${i}`}>
          <div className="wrap">
            <Reveal className="skills__panel">
              <h3>{stages[key].title}</h3>
              <p className="skills__part">{stages[key].part}</p>
              <p>{stages[key].text}</p>
              <ul>
                {skills[key].map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      ))}
    </section>
  )
}
