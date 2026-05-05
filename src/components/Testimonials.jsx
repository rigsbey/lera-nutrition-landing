const testimonials = [
  '«Впервые стало понятно, что со мной происходит. Ушла постоянная тяга к сладкому и появилась энергия.»',
  '«Без давления и запретов — но результат есть. Наконец-то это можно встроить в жизнь.»',
]

export default function Testimonials() {
  return (
    <section id="reviews" className="border-b border-[#5f6f52]/10 py-20">
      <div className="grid gap-8 md:grid-cols-[0.72fr_1.28fr] md:items-start">
        <div className="reveal">
          <p className="text-sm font-medium text-[#5f6f52]">💬 Отзывы</p>
          <h2 className="mt-4 text-3xl md:text-5xl">Что меняется в жизни после работы</h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-slate-600">
            Коротко и по делу: без «волшебных обещаний», только реальный клиентский эффект.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((item, index) => (
            <blockquote
              key={item}
              className={`card-lift rounded-[1.75rem] border border-[#5f6f52]/10 p-6 text-slate-700 shadow-[0_10px_30px_rgba(74,88,66,0.05)] ${
                index === 0 ? 'reveal bg-white/92' : 'reveal reveal-delay-1 bg-[linear-gradient(180deg,rgba(241,246,237,0.9),rgba(255,255,255,0.96))]'
              }`}
            >
              {item}
              <div className="mt-5 text-xs font-medium uppercase tracking-[0.06em] text-[#5f6f52]">
                Клиентка
              </div>
            </blockquote>
          ))}
          <blockquote className="card-lift reveal reveal-delay-2 rounded-[1.75rem] border border-[#5f6f52]/10 bg-white/92 p-6 text-slate-700 md:col-span-2">
            «Появилась система. Я перестала начинать заново каждую неделю и впервые спокойно держу ритм без срывов.»
            <div className="mt-5 text-xs font-medium uppercase tracking-[0.06em] text-[#5f6f52]">
              Клиентка
            </div>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
