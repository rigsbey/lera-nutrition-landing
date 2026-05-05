export default function About() {
  return (
    <section id="about" className="border-b border-[#5f6f52]/10 py-20">
      <h2 className="text-3xl md:text-4xl">О Лере</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-slate-600">
            Я — нутрициолог с системным подходом.
          </p>
          <p className="mt-4 text-slate-600">
            Работаю не через «уберите сахар и всё пройдёт», а через понимание, как работает твой организм.
          </p>
        </div>
        <div className="space-y-3 border-l border-[#5f6f52]/10 pl-6 text-sm font-medium text-slate-700">
          <p>гормоны</p>
          <p>ЖКТ</p>
          <p>уровень энергии</p>
          <p>питание и привычки</p>
        </div>
      </div>
      <p className="mt-8 max-w-3xl text-base leading-relaxed text-slate-600">
        Без крайностей, без демонизации продуктов — с фокусом на устойчивый результат, который можно встроить в жизнь.
      </p>
    </section>
  )
}
