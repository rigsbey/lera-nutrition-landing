import { AtSign, Mail, MessageCircle, Send } from 'lucide-react'
import { EMAIL_URL, TELEGRAM_URL, WHATSAPP_URL } from '../lib/links'

const contacts = [
  { icon: Send, title: 'Telegram', value: '@vam_svetlo_nutrition', href: TELEGRAM_URL },
  { icon: AtSign, title: 'Instagram', value: '@vam_svetlo_nutrition', href: TELEGRAM_URL },
  { icon: Mail, title: 'Email', value: 'gorbenko.fist@gmail.com', href: EMAIL_URL },
  { icon: MessageCircle, title: 'WhatsApp', value: '+7 (999) 123-45-67', href: WHATSAPP_URL },
]

export default function Contacts() {
  return (
    <section id="contacts" className="pb-12">
      <h2 className="text-3xl md:text-4xl">Контакты</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {contacts.map((contact) => (
          <a
            key={contact.title}
            href={contact.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-[#5f6f52]/10 bg-white/88 p-5 transition hover:border-[#5f6f52]/25 hover:bg-white"
          >
            <contact.icon className="h-5 w-5 text-[#5f6f52]" />
            <div>
              <p className="text-sm text-slate-500">{contact.title}</p>
              <p className="font-medium text-slate-900">{contact.value}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
