import { Plus } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import SectionHead from './SectionHead'

export default function Faq() {
  const { t } = useLocale()

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-abyss">
      <div className="section">
        <SectionHead id="faq-title" name={t.nav.faq} title={t.faq.title} />
        <div data-reveal className="mt-10 max-w-3xl border-t border-gilt/40">
          {t.faq.items.map((item) => (
            <details key={item.q} className="group border-b border-cloud/10">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-game text-xl text-white transition-colors hover:text-gilt [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <Plus
                  className="size-5 shrink-0 text-gilt transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-haze">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
