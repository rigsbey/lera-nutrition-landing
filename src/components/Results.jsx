import { WHATSAPP_URL } from '../lib/links'

const results = [
  {
    title: 'Перестаёшь жить от еды к еде',
    detail: 'Появляется более спокойное и предсказуемое состояние.',
  },
  {
    title: 'Стабильная энергия',
    detail: 'Без постоянных провалов и попыток держаться на сладком.',
  },
  {
    title: 'Понимание своего организма',
    detail: 'Становится ясно, как связаны симптомы, питание и образ жизни.',
  },
  {
    title: 'Система вместо мотивации',
    detail: 'Ты не зависишь от диет, запретов и случайных срывов.',
  },
]

export default function Results() {
  return (
    <section className="border-b border-[#5f6f52]/10 py-20">
      <div className="grid gap-8 md:grid-cols-[0.74fr_1.26fr]">
        <div>
          <p className="text-xs font-medium text-[#5f6f52]">
            Результат
          </p>
          <h2 className="mt-4 text-4xl leading-none md:text-5xl">Результаты</h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-slate-600">
            После работы у тебя появляется не ещё один список правил, а рабочая система под твой организм.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((result, index) => (
            <div
              key={result.title}
              className={`rounded-[1.9rem] border border-[#5f6f52]/10 p-6 ${
                index % 2 === 0
                  ? 'bg-[#5f6f52] text-white shadow-[0_20px_45px_rgba(74,88,66,0.16)]'
                  : 'bg-white/92 text-slate-900'
              }`}
            >
              <p className={`text-xs font-medium ${index % 2 === 0 ? 'text-[#edf3e8]/75' : 'text-[#5f6f52]'}`}>
                0{index + 1}
              </p>
              <p className="mt-6 text-2xl leading-tight">{result.title}</p>
              <p className={`mt-4 text-sm leading-relaxed ${index % 2 === 0 ? 'text-[#f6f8f2]/88' : 'text-slate-500'}`}>
                {result.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 grid gap-4 rounded-[2rem] border border-[#5f6f52]/10 bg-[linear-gradient(90deg,rgba(255,255,255,0.92),rgba(239,244,233,0.82))] p-6 md:grid-cols-[1fr_auto] md:items-center">
        <p className="max-w-2xl text-lg leading-relaxed text-slate-700">
          Ты выстраиваешь систему, а не живёшь на мотивации, запретах и постоянных попытках начать заново.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center justify-center rounded-full bg-[#5f6f52] px-6 text-sm font-semibold text-white transition hover:bg-[#4e5d45]"
        >
          Получить стратегию
        </a>
      </div>
    </section>
  )
}
