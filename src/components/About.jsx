export default function About() {
  return (
    <section id="about" className="border-b border-[#5f6f52]/10 py-20">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div className="reveal">
          <p className="text-sm font-medium text-[#5f6f52]">Мой подход</p>
          <h2 className="mt-4 text-3xl md:text-5xl">Системный подход без крайностей</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            Я — нутрициолог с системным подходом. Работаю не через «уберите сахар и всё пройдёт», а через понимание того, как работает твой организм.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Без демонизации продуктов и без жёстких схем. Цель — устойчивый результат, который можно встроить в обычную жизнь.
          </p>
        </div>
        <div className="reveal reveal-delay-1 rounded-[2rem] border border-[#5f6f52]/10 bg-white/88 p-6 card-lift">
          <p className="text-sm font-medium text-slate-500">С чем работаем</p>
          <div className="mt-4 grid gap-3 text-base font-medium text-slate-800 md:grid-cols-2">
            <p>Гормоны</p>
            <p>ЖКТ</p>
            <p>Уровень энергии</p>
            <p>Питание и привычки</p>
          </div>
          <div className="mt-6 border-t border-[#5f6f52]/10 pt-4 text-sm text-slate-600">
            5+ лет практики, 300+ клиентских кейсов, доказательный подход.
          </div>
        </div>
      </div>
    </section>
  )
}
