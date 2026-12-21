import { useLocale } from '../i18n/useLocale'
import { DISCORD_URL, STEAM_URL } from '../i18n/content'

// The one dark block on the page: the closing call, set like the back cover of the prospectus.
export default function Enroll() {
  const { t } = useLocale()

  return (
    <section aria-labelledby="enroll-title" className="bg-night text-paper">
      <div className="shell grid gap-10 py-20 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <h2 id="enroll-title" className="font-serif text-4xl leading-[1.08] font-medium sm:text-5xl">
            {t.cta.title}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-night-soft">{t.cta.lead}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn bg-paper text-night hover:bg-paper-deep">
            {t.cta.primary}
          </a>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line-light">
            {t.cta.discord}
          </a>
        </div>
      </div>
    </section>
  )
}
