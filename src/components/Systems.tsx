import { useLocale } from '../i18n/useLocale'
import SectionHead from './SectionHead'

export default function Systems() {
  const { t } = useLocale()

  return (
    <section id="systems" aria-labelledby="systems-title" className="border-t border-rule">
      <div className="section">
        <SectionHead id="systems-title" number={4} name={t.nav.systems} title={t.systems.title} lead={t.systems.lead} />

        <ul className="mt-14 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
          {t.systems.items.map((item) => (
            <li key={item.title} className="border-b border-rule py-6 sm:pr-8">
              <h3 className="font-serif text-xl font-medium">{item.title}</h3>
              <p className="mt-1.5 text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h3 className="font-serif text-3xl font-medium">{t.calendar.title}</h3>
            <p className="mt-3 text-ink-soft">{t.calendar.lead}</p>
          </div>
          <dl className="border-t border-ink">
            {t.calendar.cadence.map((c) => (
              <div key={c.name} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                <dt className="label leading-7 text-ink">{c.name}</dt>
                <dd className="text-ink-soft">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
