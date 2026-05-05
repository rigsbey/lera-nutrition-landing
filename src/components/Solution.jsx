export default function Solution() {
  return (
    <section className="border-b border-[#5f6f52]/10 py-20">
      <div className="grid gap-8 md:grid-cols-[0.72fr_1.28fr] md:items-start">
        <div>
          <p className="text-xs font-medium text-[#5f6f52]">
            Как я работаю
          </p>
          <h2 className="mt-4 text-4xl leading-none md:text-5xl">Я не даю универсальных списков</h2>
          <div className="mt-8 rounded-[1.75rem] border border-[#5f6f52]/10 bg-white/85 p-6">
            <p className="text-sm font-medium text-slate-500">Подход</p>
            <p className="mt-3 text-2xl leading-tight text-slate-900">
              Разбираем состояние по симптомам, образу жизни и реальным ограничениям, а не по шаблонной схеме.
            </p>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2.4rem] border border-[#5f6f52]/10 bg-[linear-gradient(135deg,rgba(237,243,232,0.95)_0%,rgba(251,252,249,1)_48%,rgba(245,248,241,0.92)_100%)] p-8 md:p-10">
          <div className="absolute -right-16 top-0 h-40 w-40 rounded-full bg-[#cfd9c5]/40 blur-3xl" />
          <div className="grid gap-8 md:grid-cols-[1.25fr_0.75fr]">
            <div className="relative z-10">
              <p className="max-w-2xl text-[1.9rem] leading-[1.18] text-slate-900 md:text-[2.2rem]">
                Мы разбираем твой образ жизни, питание, анализ симптомов и возможные дефициты.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                И собираем персональную стратегию, в которой есть питание без жёстких ограничений, добавки при необходимости, режим, привычки и конкретные шаги.
              </p>
            </div>
            <div className="relative z-10 flex items-start md:justify-end">
              <div className="rounded-[1.5rem] border border-[#5f6f52]/10 bg-white/82 px-6 py-5 shadow-[0_18px_40px_rgba(74,88,66,0.08)]">
                <p className="text-sm font-medium text-slate-500">Результат работы</p>
                <p className="mt-3 max-w-[12rem] text-xl leading-snug text-slate-900">
                  конкретные шаги, а не теорию
                </p>
              </div>
            </div>
          </div>
          <div className="relative z-10 mt-8 grid gap-3 md:grid-cols-3 md:[grid-auto-rows:1fr]">
            <div className="flex h-full flex-col rounded-[1.4rem] border border-white/80 bg-white/82 p-5">
              <p className="text-xs font-medium text-[#5f6f52]">01</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Питание без жёстких ограничений</p>
            </div>
            <div className="flex h-full flex-col rounded-[1.4rem] border border-white/80 bg-white/82 p-5">
              <p className="text-xs font-medium text-[#5f6f52]">02</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Добавки, если нужны</p>
            </div>
            <div className="flex h-full flex-col rounded-[1.4rem] border border-white/80 bg-white/82 p-5">
              <p className="text-xs font-medium text-[#5f6f52]">03</p>
              <p className="mt-2 text-base font-semibold text-slate-900">Режим и привычки</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
