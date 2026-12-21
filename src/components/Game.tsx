import { Play } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import { STEAM_URL } from '../i18n/content'
import SectionHead from './SectionHead'

export default function Game() {
  const { t } = useLocale()

  return (
    <section id="game" aria-labelledby="game-title" className="bg-abyss">
      <div className="section">
        <SectionHead id="game-title" name={t.nav.game} title={t.game.title} />
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div data-reveal className="space-y-5 text-lg leading-[1.75] text-cloud/90">
            {t.game.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="pt-2 font-game text-2xl text-gilt">{t.game.motto}</p>
          </div>
          <aside data-reveal className="frame-game self-start bg-deep/70 p-5" style={{ ['--d' as string]: '120ms' }}>
            <h3 className="label">{t.game.statusTitle}</h3>
            <p className="mt-2 text-haze">{t.game.status}</p>
          </aside>
        </div>

        <h3 className="mt-16 text-2xl text-white">{t.game.trailersTitle}</h3>
        <ul className="mt-5 grid gap-6 sm:grid-cols-2">
          {t.game.trailers.map((tr, i) => (
            <li key={tr.name} data-reveal style={{ ['--d' as string]: `${i * 120}ms` }}>
              <a
                href={STEAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                aria-label={`${tr.name}. ${t.game.watch}`}
              >
                <span className="relative block overflow-hidden rounded-[4px] border border-gilt/30 transition-colors group-hover:border-gilt">
                  <img
                    src={tr.image}
                    alt=""
                    width={600}
                    height={337}
                    loading="lazy"
                    className="block aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-abyss/25 transition-colors group-hover:bg-abyss/10">
                    <span className="flex size-16 items-center justify-center rounded-full border-2 border-gilt bg-abyss/75 text-gilt transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-game text-lg text-white">{tr.name}</span>
                  <span className="text-sm text-haze group-hover:text-cloud">{t.game.watch} ↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
