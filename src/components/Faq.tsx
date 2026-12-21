import { Plus } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import SectionHead from './SectionHead'

export default function Faq() {
  const { t } = useLocale()

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-rule">
      <div className="section">
        <SectionHead id="faq-title" number={6} name={t.nav.faq} title={t.faq.title} />
        <div className="mt-12 max-w-3xl border-t border-ink">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group border-b border-rule">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-serif text-xl [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <Plus
                  className="size-5 shrink-0 text-teal transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
