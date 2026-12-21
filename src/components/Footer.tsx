import { useLocale } from '../i18n/useLocale'
import { DISCORD_URL, STEAM_COMMUNITY_URL, STEAM_URL } from '../i18n/content'
import GameLogo from './GameLogo'

export default function Footer() {
  const { t } = useLocale()

  const external = [
    { href: STEAM_URL, label: t.footer.store },
    { href: STEAM_COMMUNITY_URL, label: t.footer.community },
    { href: DISCORD_URL, label: t.footer.discord },
  ]
  const internal = [
    { href: '/terms/', label: t.footer.terms },
    { href: '/privacy/', label: t.footer.privacy },
  ]
  const link = 'inline-flex min-h-11 items-center text-haze transition-colors hover:text-cloud'

  return (
    <footer className="border-t border-gilt/25 bg-abyss">
      <div className="shell grid gap-10 py-14 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
        <div className="flex items-center gap-5">
          <GameLogo sizes="128px" className="h-auto w-32 shrink-0" />
          <div>
            <p className="font-game text-lg text-gilt">{t.footer.tagline}</p>
            <p className="mt-1 text-sm text-haze">{t.footer.developer}</p>
          </div>
        </div>
        <nav aria-label={t.footer.links}>
          <ul className="grid grid-cols-2 gap-x-6">
            {external.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {l.label}
                </a>
              </li>
            ))}
            {internal.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-cloud/10">
        <div className="shell space-y-2 py-8 text-xs leading-relaxed text-haze/80">
          <p>{t.footer.disclosure}</p>
          <p>
            {t.footer.rights} {t.footer.fanNote}
          </p>
        </div>
      </div>
    </footer>
  )
}
