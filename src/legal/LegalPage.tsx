import { ArrowLeft } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import Footer from '../components/Footer'
import LanguageToggle from '../components/LanguageToggle'
import Wordmark from '../components/Wordmark'
import type { Block, LegalDocs } from './types'

// URLs written in the policy text become links.
function linkify(text: string) {
  return text.split(/(https:\/\/[^\s)]+)/).map((part, i) =>
    part.startsWith('https://') ? (
      <a
        key={i}
        href={part}
        {...(part.startsWith('https://arcanecampus.com/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        className="break-all text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
      >
        {part}
      </a>
    ) : (
      part
    ),
  )
}

function renderBlock(block: Block, key: number) {
  if (typeof block === 'string') {
    return (
      <p key={key} className="text-ink-soft">
        {linkify(block)}
      </p>
    )
  }
  return (
    <ul key={key} className="list-disc space-y-2 pl-5 text-ink-soft marker:text-teal">
      {block.list.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function LegalPage({ docs }: { docs: LegalDocs }) {
  const { locale, t } = useLocale()
  const p = docs[locale]

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] bg-ink px-4 py-3 font-medium text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t.skip}
      </a>
      <header className="sticky top-0 z-50 border-b border-rule bg-paper">
        <nav className="shell flex h-16 items-center justify-between gap-4">
          <a href="/" className="shrink-0" aria-label={p.home}>
            <Wordmark />
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle />
            <a href="/" className="btn btn-line hidden min-h-10 px-4 text-sm sm:inline-flex">
              <ArrowLeft className="size-4" aria-hidden="true" />
              {p.home}
            </a>
          </div>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="overflow-x-clip">
        <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
          <p className="label">{p.eyebrow}</p>
          <h1 className="mt-4 font-serif text-4xl font-medium tracking-[-0.01em] sm:text-5xl">{p.title}</h1>
          <p className="mt-3 text-sm text-ink-soft">{p.updated}</p>
          <div className="mt-8 space-y-4 leading-relaxed">{p.intro.map(renderBlock)}</div>

          <nav aria-label={p.tocLabel} className="mt-10 border-t-2 border-ink pt-4">
            <p className="label text-ink">{p.tocLabel}</p>
            <ol className="mt-4 grid gap-1 sm:grid-cols-2">
              {p.sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex min-h-11 items-center gap-3 text-sm text-ink-soft transition-colors hover:text-ink"
                  >
                    <span className="w-5 shrink-0 text-right font-mono text-xs text-teal">{i + 1}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {p.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-12 scroll-mt-24">
              <h2 id={`${s.id}-title`} className="font-serif text-2xl font-medium sm:text-[1.7rem]">
                <span className="mr-2 text-teal">{i + 1}.</span>
                {s.title}
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed">{s.blocks.map(renderBlock)}</div>
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  )
}
