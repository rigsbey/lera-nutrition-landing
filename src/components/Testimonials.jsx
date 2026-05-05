const testimonials = [
  '«Впервые стало понятно, что со мной происходит. Ушла постоянная тяга к сладкому и появилась энергия.»',
  '«Без давления и запретов — но результат есть. Наконец-то это можно встроить в жизнь.»',
]

export default function Testimonials() {
  return (
    <section id="reviews" className="border-b border-[#5f6f52]/10 py-20">
      <h2 className="text-3xl md:text-4xl">Отзывы</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {testimonials.map((item) => (
          <blockquote key={item} className="rounded-[1.75rem] border border-[#5f6f52]/10 bg-white/88 p-6 text-slate-600 shadow-[0_10px_30px_rgba(74,88,66,0.05)]">
            {item}
          </blockquote>
        ))}
      </div>
    </section>
  )
}
