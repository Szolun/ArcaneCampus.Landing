import { useLocale } from '../i18n/useLocale'
import SectionHead from './SectionHead'

export default function Game() {
  const { t } = useLocale()

  return (
    <section id="game" aria-labelledby="game-title" className="section">
      <SectionHead id="game-title" number={1} name={t.nav.game} title={t.game.title} />
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <div className="space-y-5 text-lg leading-[1.75]">
          {t.game.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pt-3 font-serif text-2xl text-teal italic">{t.game.motto}</p>
        </div>
        <aside className="self-start border-t-2 border-ink pt-5">
          <h3 className="label text-ink">{t.game.statusTitle}</h3>
          <p className="mt-3 text-ink-soft">{t.game.status}</p>
        </aside>
      </div>
    </section>
  )
}
