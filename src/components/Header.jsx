import { TELEGRAM_URL } from '../lib/links'

const links = [
  { href: '#about', label: 'О специалисте' },
  { href: '#services', label: 'Услуги' },
  { href: '#process', label: 'Процесс' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#5f6f52]/10 bg-white/78 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#hero" className="text-lg font-semibold tracking-tight text-slate-900">Nutri Practice</a>
        <nav className="hidden gap-5 text-sm font-medium md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-slate-500 transition hover:text-slate-900">
              {link.label}
            </a>
          ))}
        </nav>
        <a href={TELEGRAM_URL} target="_blank" rel="noreferrer" className="rounded-full bg-[#5f6f52] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#4e5d45]">
          Записаться
        </a>
      </div>
    </header>
  )
}
