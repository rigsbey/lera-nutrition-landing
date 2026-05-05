import { TELEGRAM_URL, WHATSAPP_URL } from '../lib/links'

const services = [
  {
    title: '🧾 Нутри-стратегия',
    description: 'Глубокий разбор и персональный план.',
    includes: 'Подробная анкета, анализ состояния, питание, добавки, режим, пошаговая стратегия.',
    fit: 'Подходит, если хочешь понять, что с тобой происходит и что делать.',
    cta: 'Получить стратегию',
    href: TELEGRAM_URL,
    tone: 'bg-[linear-gradient(180deg,rgba(238,244,232,0.98),rgba(255,255,255,0.96))]',
  },
  {
    title: '💬 Консультация',
    description: 'Разбор текущей ситуации и рекомендации.',
    includes: 'Подходит, если есть конкретный вопрос или симптом.',
    fit: '',
    cta: 'Записаться',
    href: TELEGRAM_URL,
    tone: 'bg-white/96',
  },
  {
    title: '📈 Сопровождение',
    description: 'Стратегия, поддержка и корректировки.',
    includes: 'Подходит, если нужна система и контроль, чтобы не слиться.',
    fit: '',
    cta: 'Узнать подробнее',
    href: WHATSAPP_URL,
    tone: 'bg-[linear-gradient(180deg,rgba(247,249,243,0.98),rgba(255,255,255,0.96))]',
  },
]

export default function Services() {
  return (
    <section id="services" className="border-b border-[#5f6f52]/10 py-20">
      <p className="text-sm font-medium text-[#5f6f52]">💼 Услуги</p>
      <h2 className="mt-3 text-3xl md:text-4xl">Форматы работы</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {services.map((service, index) => (
          <article
            key={service.title}
            className={`group flex h-full flex-col rounded-[2rem] border border-[#5f6f52]/10 p-6 shadow-[0_18px_40px_rgba(74,88,66,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#5f6f52]/25 hover:shadow-[0_22px_50px_rgba(74,88,66,0.08)] ${service.tone}`}
          >
            <p className="inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-[#5f6f52]">0{index + 1}</p>
            <div className="flex-1">
              <h3 className="mt-4 text-2xl">{service.title}</h3>
              <p className="mt-2 text-slate-600">{service.description}</p>
              <p className="mt-2 text-sm text-slate-500">{service.includes}</p>
              {service.fit ? <p className="mt-2 text-sm text-slate-500">{service.fit}</p> : null}
            </div>
            <a
              href={service.href}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-[#5f6f52]/15 bg-white/85 px-5 text-sm font-semibold transition group-hover:bg-[#5f6f52] group-hover:text-white"
            >
              {service.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
