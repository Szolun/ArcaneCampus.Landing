import { useLocale } from '../i18n/useLocale'
import { DISCORD_URL, STEAM_URL } from '../i18n/content'
import DiscordIcon from './DiscordIcon'
import { asset } from '../asset'

// The closing call, over the academy at dusk from the Steam store page.
export default function Enroll() {
  const { t } = useLocale()

  return (
    <section aria-labelledby="enroll-title" className="relative isolate overflow-hidden bg-abyss">
      <img
        src={asset('/images/scenes/dusk-1438.webp')}
        srcSet={asset('/images/scenes/dusk-960.webp 960w, /images/scenes/dusk-1438.webp 1438w')}
        sizes="100vw"
        alt=""
        width={1438}
        height={810}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-abyss/60" aria-hidden="true" />
      <div data-reveal className="shell flex flex-col items-center py-24 text-center md:py-32">
        <h2 id="enroll-title" className="text-4xl text-white [text-shadow:0_2px_10px_rgb(8_17_43/0.6)] sm:text-6xl">
          {t.cta.title}
        </h2>
        <p className="mt-5 max-w-xl text-lg text-cloud/90">{t.cta.lead}</p>
        <div className="mt-9 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
          <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn-game w-full sm:w-auto">
            {t.cta.primary}
          </a>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost-game w-full bg-abyss/40 sm:w-auto">
            <DiscordIcon />
            {t.cta.discord}
          </a>
        </div>
      </div>
    </section>
  )
}
