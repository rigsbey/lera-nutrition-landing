const steps = [
  'Ты заполняешь анкету',
  'Я анализирую твоё состояние',
  'Ты получаешь стратегию',
  'При необходимости идём в сопровождение',
]

export default function Process() {
  return (
    <section id="process" className="border-b border-[#5f6f52]/10 py-20">
      <h2 className="text-3xl md:text-4xl">Как проходит работа</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {steps.map((step, index) => (
          <div key={step} className="border-t border-[#5f6f52]/10 pt-4">
            <p className="text-sm text-slate-500">0{index + 1}</p>
            <p className="mt-2 font-medium">{step}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
