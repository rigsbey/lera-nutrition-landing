import { TELEGRAM_URL } from '../lib/links'

export default function Hero() {
  return (
    <section id="hero" className="fade-in-up grid gap-10 border-b border-[#5f6f52]/10 pb-24 pt-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
      <div>
        <p className="mb-6 inline-flex rounded-full border border-[#5f6f52]/10 bg-white/80 px-4 py-2 text-sm font-medium text-[#5f6f52]">
          Нутрициология для женщин
        </p>
        <h1 className="max-w-3xl text-4xl leading-[1.02] md:text-6xl">
          Ты не «слабая» —
          <span className="text-[#7c9a74]"> у тебя просто нет системы,</span> которая работает
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          Я помогаю выстроить питание и образ жизни так, чтобы ушли усталость, тяга к сладкому и постоянные срывы — без жёстких диет и запретов.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="rounded-full bg-[#5f6f52] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4e5d45]">
            Получить свою стратегию
          </a>
          <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="rounded-full border border-[#5f6f52]/15 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#f2f5ef]">
            Записаться на консультацию
          </a>
        </div>
        <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-[#5f6f52]/10 bg-white/80 p-4">
            <p className="text-xs font-medium text-slate-500">Фокус</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">Гормоны</p>
          </div>
          <div className="rounded-2xl border border-[#5f6f52]/10 bg-white/80 p-4">
            <p className="text-xs font-medium text-slate-500">Фокус</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">ЖКТ и энергия</p>
          </div>
          <div className="rounded-2xl border border-[#5f6f52]/10 bg-white/80 p-4 col-span-2 md:col-span-1">
            <p className="text-xs font-medium text-slate-500">Подход</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">Без запретов и крайностей</p>
          </div>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[#5f6f52]/10 bg-[linear-gradient(180deg,#edf3e8_0%,#fafcf8_100%)] p-3 shadow-[0_24px_70px_rgba(74,88,66,0.08)]">
          <img
            src="/lera-photo-web.jpg"
            alt="Нутрициолог"
            className="h-full w-full rounded-[1.4rem] border border-white/80 object-cover object-center"
          />
        </div>
      </div>
    </section>
  )
}
