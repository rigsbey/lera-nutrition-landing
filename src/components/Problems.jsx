const items = [
  {
    title: 'Постоянно хочется сладкого',
    note: 'Даже после еды.',
  },
  {
    title: 'Есть усталость',
    note: 'Нет стабильной энергии в течение дня.',
  },
  {
    title: 'Проблемы с ЖКТ',
    note: 'Вздутие, тяжесть, нестабильное пищеварение.',
  },
  {
    title: 'Скачет настроение',
    note: 'Тревожность и нестабильное состояние.',
  },
  {
    title: 'Нет системы',
    note: 'Сегодня «правильно», завтра хаос.',
  },
]

export default function Problems() {
  return (
    <section className="border-b border-[#5f6f52]/10 py-20">
      <div className="rounded-[2.25rem] border border-[#5f6f52]/10 bg-[linear-gradient(135deg,rgba(242,247,239,0.88),rgba(255,255,255,0.96))] p-6 md:p-8">
        <div className="grid gap-8 md:grid-cols-[0.68fr_1.32fr] md:items-start">
          <div>
            <p className="text-sm font-medium text-[#5f6f52]">💔 С чем чаще всего приходят</p>
            <h2 className="mt-4 text-4xl leading-none md:text-5xl">Ты узнаешь себя, если</h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-slate-600">
              Ты уже пробовала «питаться правильно», но это не работает долго и не даёт устойчивого состояния.
            </p>
            <div className="mt-6 w-16 border-t border-[#5f6f52]/20" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
          {items.map((item, index) => (
            <div
              key={item.title}
              className={`rounded-[1.75rem] border border-[#5f6f52]/10 bg-white/92 p-6 transition hover:-translate-y-1 hover:border-[#5f6f52]/20 hover:shadow-[0_20px_40px_rgba(74,88,66,0.06)] ${
                index === 4 ? 'md:col-span-2' : ''
              }`}
            >
              <p className="text-xs font-medium text-[#5f6f52]">
                0{index + 1}
              </p>
              <div>
                <p className={`mt-3 leading-tight text-slate-900 ${index === 4 ? 'text-[2rem] md:max-w-2xl' : 'text-2xl'}`}>{item.title}</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">{item.note}</p>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  )
}
