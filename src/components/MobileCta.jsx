import { TELEGRAM_URL } from '../lib/links'

export default function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#5f6f52]/10 bg-white/95 p-3 backdrop-blur md:hidden">
      <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="block rounded-full bg-[#5f6f52] py-3 text-center text-sm font-semibold text-white">
        Записаться
      </a>
    </div>
  )
}
