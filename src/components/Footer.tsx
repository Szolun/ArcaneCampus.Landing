import { useLocale } from '../i18n/useLocale'
import { DISCORD_URL, STEAM_COMMUNITY_URL, STEAM_URL } from '../i18n/content'
import Wordmark from './Wordmark'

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

  return (
    <footer className="border-t border-rule bg-paper-deep">
      <div className="shell grid gap-10 py-14 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div>
          <Wordmark size="lg" />
          <p className="mt-3 font-serif text-lg text-ink-soft italic">{t.footer.tagline}</p>
          <p className="mt-1 text-sm text-ink-soft">{t.footer.developer}</p>
        </div>
        <nav aria-label={t.footer.links}>
          <ul className="grid grid-cols-2 gap-x-6">
            {external.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center underline decoration-rule underline-offset-4 hover:decoration-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            {internal.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex min-h-11 items-center underline decoration-rule underline-offset-4 hover:decoration-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-rule">
        <div className="shell space-y-2 py-8 text-xs leading-relaxed text-ink-soft">
          <p>{t.footer.disclosure}</p>
          <p>
            {t.footer.rights} {t.footer.fanNote}
          </p>
        </div>
      </div>
    </footer>
  )
}
