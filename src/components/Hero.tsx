import { useLocale } from '../i18n/useLocale'
import { DISCORD_URL, STEAM_URL } from '../i18n/content'
import DiscordIcon from './DiscordIcon'
import GameLogo from './GameLogo'
import { asset } from '../asset'

// The title screen of the game: the floating academy behind the official logo.
export default function Hero() {
  const { t } = useLocale()

  return (
    <section id="top" aria-labelledby="hero-title" className="bg-abyss text-cloud">
      <div className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden">
        <img
          src={asset('/images/scenes/academy-1600.webp')}
          srcSet={asset('/images/scenes/academy-960.webp 960w, /images/scenes/academy-1600.webp 1600w')}
          sizes="100vw"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full animate-drift object-cover object-[60%_30%]"
        />
        {/* Darkens only the lower part of the scene, where the text sits. */}
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(8_17_43/0.05)_30%,rgb(8_17_43/0.7)_62%,rgb(8_17_43/0.97))]"
          aria-hidden="true"
        />

        <div className="shell flex flex-col items-center pt-24 pb-14 text-center md:pb-16">
          <GameLogo priority className="h-auto w-[min(400px,70vw)] animate-crest drop-shadow-[0_6px_14px_rgb(8_17_43/0.45)]" />
          <h1
            id="hero-title"
            style={{ ['--d' as string]: '250ms' }}
            className="enter mt-6 max-w-3xl font-game text-3xl leading-tight text-white [text-shadow:0_2px_10px_rgb(8_17_43/0.6)] sm:text-[2.6rem]"
          >
            {t.hero.title}
          </h1>
          <p className="enter mt-4 max-w-2xl font-body text-lg text-cloud/90" style={{ ['--d' as string]: '380ms' }}>{t.hero.lead}</p>
          <div
            className="enter mt-9 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row"
            style={{ ['--d' as string]: '500ms' }}
          >
            <a href={STEAM_URL} target="_blank" rel="noopener noreferrer" className="btn-game w-full sm:w-auto">
              {t.hero.primary}
            </a>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost-game w-full sm:w-auto">
              <DiscordIcon />
              {t.hero.discord}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gilt/30 bg-deep">
        <dl className="shell grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {t.facts.map((f) => (
            <div key={f.label} className="py-5 pr-4">
              <dt className="font-mono text-[0.7rem] tracking-[0.14em] text-gilt uppercase">{f.label}</dt>
              <dd className="mt-1 font-body font-semibold text-cloud">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
