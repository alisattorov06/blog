export const profile = {
  name: 'Alixon Sattorov',
  fullName: "Alixon Sattorov Sharifxon o'g'li",
  alternateNames: [
    'Sattorov Alixon',
    "Sattorov Alixon Sharifxon o'g'li",
    'Ali Sattorov',
    'Alixon Sharifxon o‘g‘li Sattorov',
  ],
  role: 'Full-Stack Developer & AI Product Builder',
  siteUrl: 'https://myimkon.uz',
  tagline:
    "Real muammolarni texnologiya yordamida hal qiladigan web platformalar, sun'iy intellekt integratsiyalari va avtomatlashtirilgan tizimlar yarataman.",
  university:
    "Farg'ona davlat texnika universiteti — Kompyuter injiniringi",
  mission:
    "Texnologiya yordamida insonlar va tashkilotlarning imkoniyatlarini oshiradigan zamonaviy, qulay va samarali mahsulotlar yaratish.",
  about: [
    "Men Alixon Sattorov (Sattorov Alixon Sharifxon o'g'li), Full-Stack dasturchi va texnologiya ishqiboziman.",
    "Dasturlashga bo'lgan qiziqishim oddiy veb sahifalar yaratishdan boshlangan bo'lsa-da, bugungi kunda murakkab web platformalar, AI integratsiyalari, ma'lumotlar bazalari va avtomatlashtirilgan tizimlar ustida ishlamoqdaman.",
    "Hozirda Farg'ona davlat texnika universitetining Axborot texnologiyalari va telekommunikatsiyalar fakultetida Kompyuter injiniringi yo'nalishida tahsil olaman.",
    "Men uchun dasturlash shunchaki kod yozish emas. Bu — muammoni tahlil qilish, samarali yechim topish va odamlarning ishini osonlashtiradigan mahsulot yaratish jarayonidir.",
    "Asosiy maqsadim O'zbekiston va xalqaro bozor uchun foydali IT mahsulotlar yaratish hamda texnologiyalar orqali insonlar imkoniyatlarini kengaytirishdir.",
  ],
  values: [
    "Doimiy o'rganish",
    'Intizom',
    'Sifatli natija',
    'Halollik',
    'Innovatsiya',
    "Muammoni yechishga yo'naltirilgan fikrlash",
  ],
  focus: [
    'Full-Stack Web Development',
    'Backend Arxitekturasi',
    'REST API Yaratish',
    "Sun'iy Intellekt Integratsiyasi",
    'HR Texnologiyalari',
    "Ma'lumotlar Bazasi Loyihalash",
    'Deployment va Server Boshqaruvi',
    'Avtomatlashtirilgan Tizimlar',
    'Mahsulot Dizayni va UX Fikrlash',
  ],
}

export const skills = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI/UX Principles'],
  Backend: [
    'Python',
    'Flask',
    'REST API',
    'Authentication Systems',
    'Role Based Access Control',
  ],
  Database: ['SQLite', 'SQL Query Optimization', 'Data Modeling'],
  AI: [
    'Gemini API',
    'OpenAI API',
    'AI Candidate Ranking',
    'AI Test Generation',
    'Workflow Automation',
  ],
  DevOps: ['Git', 'GitHub', 'Render', 'Netlify', 'Linux Environment'],
}

export const projects = [
  {
    id: 'quizlab',
    name: 'QuizLab',
    url: 'https://quizlab.uz/',
    logo: '/quizlab-logo.webp',
    year: '2025',
    accent: '#2563eb',
    description:
      "Online testlar yaratish, natijalarni baholash va sertifikatlar berish imkoniyatini taqdim etuvchi platforma.",
    features: [
      'Online test yaratish',
      'Avtomatik baholash',
      'Sertifikatlar berish',
      'Natijalar analitikasi',
    ],
  },
]

export const timeline = [
  {
    year: '2022',
    title: 'Dvigatel diagnostikasi',
    text: "Namangandagi 2-son kasb-hunar kollejida avtomobil dvigatellarini diagnostika qilish va ta'mirlashni o'rgandim.",
  },
  {
    year: '2024',
    title: "Universitetga qabul",
    text: "Farg'ona davlat texnika universitetiga o'qishga qabul qilindim va dasturlashni professional darajada o'rganishni boshladim.",
  },
  {
    year: '2025',
    title: 'QuizLab',
    text: 'QuizLab platformasini ishlab chiqdim. Online testlar, baholash va sertifikatlar tizimi yaratildi.',
  },
  {
    year: '2026',
    title: 'National AI Hackathon',
    text: "Farg'ona bosqichida MyImkon loyihasi bilan 3-o'rinni egalladik va 10 000 000 so'mlik sertifikat oldik.",
  },
  {
    year: '2026',
    title: 'PremiumSoft',
    text: "Farg'onadagi PremiumSoft kompaniyasida Frontend dasturchi sifatida ish boshladim.",
  },
  {
    year: '2026',
    title: 'ICPC Uzbekistan',
    text: "Xalqaro dasturlash musobaqasining O'zbekiston saralash bosqichida Honorable Mention oldim.",
  },
  {
    year: 'Hozir',
    title: 'AI Recruiting',
    text: 'AI asosidagi recruiting texnologiyalari va yangi avlod HR platformalari ustida ishlashni davom ettirmoqdaman.',
  },
]

/** `id` names both files: /certificates/<id>.pdf and /certificates/<id>.webp */
export const certificates = [
  { id: 'icpc-2026', title: "ICPC Uzbekistan: Honorable Mention", issuer: 'ICPC Foundation, 2026', category: 'Tanlov' },
  { id: 'ai500-hackathon', title: "AI500! Hackathon, 1-bosqich", issuer: 'Agrobank, 2025', category: 'Tanlov' },
  { id: 'five-million-ai-leaders', title: "Five Million AI Leaders", issuer: 'Dubai Future Foundation, 2026', category: 'AI' },
  { id: 'scrimba-ai-apps', title: "Build AI Apps with ChatGPT, DALL·E and GPT-4", issuer: 'Scrimba, 2025', category: 'AI' },
  { id: 'virginia-economics-of-ai', title: "The Economics of AI", issuer: 'University of Virginia, 2025', category: 'AI' },
  { id: 'google-generative-ai', title: "Introduction to Generative AI", issuer: 'Google Cloud, 2025', category: 'AI' },
  { id: 'hp-ai-business', title: "AI for Business Professionals", issuer: 'HP LIFE, 2025', category: 'AI' },
  { id: 'smm-ai-savodxon', title: "SMM AI Savodxon", issuer: 'Aloqabank', category: 'AI' },
  { id: '35000-tashabbus', title: "35 000 tashabbus", issuer: 'Milliy yoshlar tashabbusi platformasi, 2026', category: 'Tanlov' },
  { id: 'startup-school', title: "Startup School", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'become-a-founder', title: "Become a Founder", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'idea-to-mvp', title: "Idea to MVP", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'mvp-to-monetization', title: "MVP to Monetization", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'customer-discovery', title: "Customer Discovery: mijozlarni o'rganish", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'custdev-launch', title: "CustDev, Launch va Biznes Modellar", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'art-of-pitch', title: "The Art of Pitch", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'investitsiya-jalb-qilish', title: "Investitsiya jalb qilish", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'biznes-angellar', title: "Biznes angellar: startapning birinchi sherigi", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'sotuv-kursi', title: "Asoschilar uchun sotuv kursi", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'jamoa-shakllantirish', title: "Jamoa shakllantirish", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'hunting-va-boshqaruv', title: "Hunting va boshqaruv", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'startup-goyasi', title: "Startup g'oyasini topish va baholash", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'startup-rakurs', title: "Startup Rakurs", issuer: 'Debocha, 2026', category: 'Startup' },
  { id: 'google-sheets', title: "Google Sheets", issuer: 'Google Cloud, 2025', category: 'Google' },
  { id: 'google-docs', title: "Google Docs", issuer: 'Google Cloud, 2025', category: 'Google' },
  { id: 'google-drive', title: "Google Drive", issuer: 'Google Cloud, 2025', category: 'Google' },
  { id: 'google-calendar', title: "Google Calendar", issuer: 'Google Cloud, 2025', category: 'Google' },
  { id: 'google-gmail', title: "Gmail", issuer: 'Google Cloud, 2025', category: 'Google' },
  { id: 'colorado-teamwork', title: "Teamwork Skills: Communicating Effectively in Groups", issuer: 'University of Colorado Boulder, 2025', category: 'Boshqa' },
  { id: 'rework-biznes-sahifa', title: "Akkaunt va biznes sahifa ochish", issuer: 'Rework, 2026', category: 'Boshqa' },
]

export const contacts = [
  {
    label: 'GitHub',
    value: '@alisattorov06',
    href: 'https://github.com/alisattorov06',
    icon: 'github' as const,
  },
  {
    label: 'Telegram',
    value: '@sattorov_aliy',
    href: 'https://t.me/sattorov_aliy',
    icon: 'telegram' as const,
  },
  {
    label: 'Telefon',
    value: '+998 95 188 45 65',
    href: 'tel:+998951884565',
    icon: 'phone' as const,
  },
  {
    label: 'Email',
    value: 'sattorovalixon06@gmail.com',
    href: 'mailto:sattorovalixon06@gmail.com',
    icon: 'email' as const,
  },
  {
    label: 'Instagram',
    value: '@sattorov_alixan',
    href: 'https://instagram.com/sattorov_alixan',
    icon: 'instagram' as const,
  },
  {
    label: 'YouTube',
    value: '@unofficial_phone',
    href: 'https://youtube.com/@unofficial_phone',
    icon: 'youtube' as const,
  },
  {
    label: 'LinkedIn',
    value: 'Sattorov Alixon',
    href: 'https://www.linkedin.com/in/alixon-sattorov-195470358',
    icon: 'linkedin' as const,
  },
  {
    label: 'X Twitter',
    value: '@sattorov_ali',
    href: 'https://twitter.com/sattorov_ali',
    icon: 'twitter' as const,
  },
]

export const blogPosts = [
  {
    slug: 'ai-hr-kelajagi',
    title: 'AI asosidagi HR — recruiting kelajagi',
    excerpt:
      "MyImkon tajribasidan: sun'iy intellekt nomzodlarni qanday saralaydi va HR jamoalarining ish yukini qanday kamaytiradi.",
    tag: 'AI · HR',
  },
  {
    slug: 'mvp-dan-monetizatsiyaga',
    title: "MVP dan monetizatsiyaga: Startup yo'li",
    excerpt:
      "G'oyani tekshirish, MVP yaratish va kredit asosidagi biznes modelni qurish haqida amaliy fikrlar.",
    tag: 'Startup',
  },
  {
    slug: 'quizlab-orqasidagi-fikr',
    title: 'QuizLab: ta\'limni avtomatlashtirish',
    excerpt:
      'Online testlar, baholash va sertifikatlar — oddiy muammoni professional platformaga aylantirish jarayoni.',
    tag: 'Product',
  },
]

export const hackathon = {
  event: 'National AI Hackathon: Fergana',
  place: "3-o'rin",
  date: '2026-yil 20–23-may',
  venue: "Farg'ona IT Park",
  prize: "10 000 000 so'm",
  text: "Jamoamiz bilan MyImkon'ni taqdim etdik. U kompaniyalarga vakansiya ochish, AI yordamida test tuzish va mos nomzodlarni saralashda yordam beradi.",
}

/** `id` names the file: /gallery/alixon-sattorov-<id>.webp */
export const gallery = [
  { id: "hackathon-jamoa", title: "National AI Hackathon, jamoa ish joyida", width: 1600, height: 1200 },
  { id: "hackathon-3-orin", title: "3-o'rin sertifikati bilan", width: 1200, height: 1600 },
  { id: "hackathon-ish-jarayoni", title: "National AI Hackathon, ish jarayoni", width: 1600, height: 1067 },
  { id: "hackathon-fergana", title: "National AI Hackathon: Fergana", width: 1600, height: 1200 },
  { id: "mustaqillik-35-yil", title: "Mustaqillikning 35 yilligi, taqdirlash marosimi", width: 1280, height: 851 },
  { id: "yil-talabasi-2026", title: "«Yil talabasi 2026» tanlovi, taqdimot", width: 1600, height: 1066 },
  { id: "it-park-fargona", title: "Farg'ona IT Park", width: 1280, height: 960 },
  { id: "talabalar-murojaati", title: "Talabalar murojaatlari platformasi taqdimoti", width: 1600, height: 1066 },
  { id: "taqdimot", title: "«Yil talabasi 2026», auditoriya oldida", width: 1600, height: 1066 },
  { id: "uchrashuv", title: "Uchrashuv", width: 1600, height: 1066 },
  { id: "davra-suhbati", title: "Davra suhbati", width: 1280, height: 851 },
]
