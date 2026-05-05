import { AtSign, Mail, MessageCircle, Send } from 'lucide-react'

const contacts = [
  { icon: Send, title: 'Telegram', value: '@vam_svetlo_nutrition' },
  { icon: AtSign, title: 'Instagram', value: '@vam_svetlo_nutrition' },
  { icon: Mail, title: 'Email', value: 'gorbenko.fist@gmail.com' },
  { icon: MessageCircle, title: 'WhatsApp', value: '+7 (999) 123-45-67' },
]

export default function Contacts() {
  return (
      <section id="contacts" className="pb-12">
      <h2 className="text-3xl md:text-4xl">Контакты</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {contacts.map((contact) => (
          <div key={contact.title} className="flex items-center gap-4 rounded-2xl border border-cyan-950/10 bg-white/88 p-5">
            <contact.icon className="h-5 w-5 text-cyan-800" />
            <div>
              <p className="text-sm text-slate-500">{contact.title}</p>
              <p className="font-medium text-slate-900">{contact.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
