import { useLocale } from '../i18n/useLocale'
import { DISCORD_URL, STEAM_URL } from '../i18n/content'

export default function Hero() {
  const { t } = useLocale()

  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-rule">
      <div className="shell grid gap-12 pt-14 pb-16 md:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-14 lg:pb-20">
        <div>
          <p className="label">{t.hero.kicker}</p>
          <h1
            id="hero-title"
            className="mt-6 font-serif text-[2.6rem] leading-[1.04] font-medium tracking-[-0.015em] sm:text-6xl lg:text-[4.1rem]"
          >
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">{t.hero.lead}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {t.hero.primary}
            </a>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              {t.hero.discord}
            </a>
          </div>
        </div>

        <figure>
          <div className="plate">
            <img
              src="/images/campus/winter-1600.webp"
              srcSet="/images/campus/winter-900.webp 900w, /images/campus/winter-1600.webp 1600w"
              sizes="(min-width: 1024px) 60vw, 100vw"
              alt={t.hero.imageAlt}
              width={1600}
              height={900}
              fetchPriority="high"
              className="block aspect-video w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 flex gap-3 text-sm text-ink-soft">
            <span className="font-mono text-xs leading-6 tracking-[0.12em] uppercase">Fig. 1</span>
            <span>{t.hero.plate}</span>
          </figcaption>
        </figure>
      </div>

      <div className="shell">
        <dl className="grid grid-cols-2 border-t border-rule sm:grid-cols-3 lg:grid-cols-6">
        {t.facts.map((f) => (
          <div key={f.label} className="border-rule py-5 pr-4 max-lg:border-b">
            <dt className="label">{f.label}</dt>
            <dd className="mt-1.5 text-[0.95rem] font-medium">{f.value}</dd>
          </div>
        ))}
        </dl>
      </div>
    </section>
  )
}
