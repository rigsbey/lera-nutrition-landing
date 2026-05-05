import { TELEGRAM_URL, WHATSAPP_URL } from '../lib/links'

export default function CtaBlock() {
  return (
    <section id="cta" className="py-20">
      <div className="rounded-[2rem] border border-[#5f6f52]/10 bg-[linear-gradient(180deg,rgba(238,244,232,0.95),rgba(255,255,255,0.98))] px-6 py-12 text-center md:px-12">
        <h2 className="text-4xl md:text-5xl">Тебе не нужна ещё одна диета.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-slate-600">
          Тебе нужна система, которая работает под тебя.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-[#5f6f52] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#4e5d45]">
            Записаться на консультацию
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-block rounded-full border border-[#5f6f52]/15 bg-white/80 px-7 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#f2f5ef]">
            Получить свою стратегию
          </a>
        </div>
      </div>
    </section>
  )
}
