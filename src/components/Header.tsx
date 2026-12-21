import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import { DISCORD_URL, STEAM_URL } from '../i18n/content'
import LanguageToggle from './LanguageToggle'
import DiscordIcon from './DiscordIcon'
import { asset } from '../asset'

export default function Header() {
  const { t } = useLocale()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const links = [
    { href: '#game', label: t.nav.game },
    { href: '#classes', label: t.nav.classes },
    { href: '#campus', label: t.nav.campus },
    { href: '#systems', label: t.nav.systems },
    { href: '#requirements', label: t.nav.requirements },
    { href: '#faq', label: t.nav.faq },
  ]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-gilt/25 bg-abyss text-cloud">
      <nav className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="shrink-0" aria-label="Arcane Campus" onClick={() => setOpen(false)}>
          <img src={asset('/images/ui/logo-200.webp')} alt="Arcane Campus" width={200} height={143} className="h-12 w-auto" />
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative font-game text-[0.98rem] tracking-wide text-haze transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-center after:scale-x-0 after:bg-gilt after:transition-transform after:duration-300 hover:text-cloud hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageToggle />
          </div>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.discord}
            className="hidden size-11 items-center justify-center text-haze transition-colors hover:text-cloud sm:inline-flex"
          >
            <DiscordIcon className="size-6" />
          </a>
          <a
            href={STEAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-game hidden min-h-11 text-base sm:inline-flex"
          >
            {t.nav.wishlist}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center text-cloud lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gilt/25 bg-abyss lg:hidden"
      >
        <ol className="shell py-4">
          {links.map((l, i) => (
            <li key={l.href} className="border-b border-cloud/10">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-16 items-baseline gap-4 font-game text-2xl text-cloud"
              >
                <span className="w-7 font-mono text-xs text-gilt">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <div className="shell flex flex-col gap-6 pb-10">
          <div className="flex items-center justify-between sm:hidden">
            <span className="label text-haze">{t.nav.language}</span>
            <LanguageToggle />
          </div>
          <a
            href={STEAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-game w-full"
            onClick={() => setOpen(false)}
          >
            {t.hero.primary}
          </a>
        </div>
      </div>
    </header>
  )
}
