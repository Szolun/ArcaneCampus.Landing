import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import { STEAM_URL } from '../i18n/content'
import LanguageToggle from './LanguageToggle'
import Wordmark from './Wordmark'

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
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <nav className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="shrink-0" onClick={() => setOpen(false)}>
          <Wordmark />
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[0.92rem] text-ink-soft transition-colors hover:text-ink">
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
            href={STEAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden min-h-10 px-4 text-sm sm:inline-flex"
          >
            {t.nav.wishlist}
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center text-ink lg:hidden"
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
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-rule bg-paper lg:hidden"
      >
        <ol className="shell py-4">
          {links.map((l, i) => (
            <li key={l.href} className="border-b border-rule">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-16 items-baseline gap-4 font-serif text-2xl text-ink"
              >
                <span className="w-7 font-mono text-xs text-ink-soft">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
        <div className="shell flex flex-col gap-6 pb-10">
          <div className="flex items-center justify-between sm:hidden">
            <span className="label">{t.nav.language}</span>
            <LanguageToggle />
          </div>
          <a
            href={STEAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
            onClick={() => setOpen(false)}
          >
            {t.hero.primary}
          </a>
        </div>
      </div>
    </header>
  )
}
