import { useLocale } from '../i18n/useLocale'
import SectionHead from './SectionHead'

export default function Systems() {
  const { t } = useLocale()

  return (
    <section id="systems" aria-labelledby="systems-title" className="bg-abyss">
      <div className="section">
        <SectionHead id="systems-title" name={t.nav.systems} title={t.systems.title} lead={t.systems.lead} />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.systems.items.map((item) => (
            <li key={item.title} className="rounded-[4px] border border-cloud/10 bg-deep/60 p-5">
              <h3 className="text-xl text-white">{item.title}</h3>
              <p className="mt-1.5 text-haze">{item.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h3 className="text-3xl text-white">{t.calendar.title}</h3>
            <p className="mt-3 text-haze">{t.calendar.lead}</p>
          </div>
          <dl className="border-t border-gilt/40">
            {t.calendar.cadence.map((c) => (
              <div key={c.name} className="grid gap-1 border-b border-cloud/10 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-game text-lg text-gilt">{c.name}</dt>
                <dd className="text-cloud/90">{c.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
