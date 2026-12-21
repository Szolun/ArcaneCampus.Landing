import { useLocale } from '../i18n/useLocale'
import type { Locale } from '../i18n/content'

const options: { value: Locale; label: string; name: string }[] = [
  { value: 'pt', label: 'PT', name: 'Português' },
  { value: 'en', label: 'EN', name: 'English' },
]

export default function LanguageToggle() {
  const { locale, setLocale, t } = useLocale()

  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center font-mono text-xs tracking-[0.12em]">
      {options.map((o, i) => {
        const active = o.value === locale
        return (
          <span key={o.value} className="flex items-center">
            {i > 0 && <span className="px-0.5 text-rule" aria-hidden="true">/</span>}
            <button
              type="button"
              lang={o.value === 'pt' ? 'pt-BR' : 'en'}
              aria-pressed={active}
              aria-label={o.name}
              onClick={() => setLocale(o.value)}
              className={`min-h-11 min-w-9 cursor-pointer px-1.5 underline-offset-4 transition-colors ${
                active ? 'text-ink underline decoration-teal decoration-2' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {o.label}
            </button>
          </span>
        )
      })}
    </div>
  )
}
