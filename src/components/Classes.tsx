import { useRef, useState, type KeyboardEvent } from 'react'
import { useLocale } from '../i18n/useLocale'
import { CLASS_KEYS, type ClassKey, type Gender } from '../i18n/content'
import SectionHead from './SectionHead'

const genders: Gender[] = ['f', 'm']

const art = (key: ClassKey, gender: Gender) => ({
  src: `/images/classes/${key}-${gender}-900.webp`,
  srcSet: `/images/classes/${key}-${gender}-480.webp 480w, /images/classes/${key}-${gender}-900.webp 900w`,
})

const ART_SIZES = '(min-width: 1024px) 420px, (min-width: 640px) 380px, 80vw'

const prefetched = new Set<string>()

function prefetch(key: ClassKey, gender: Gender) {
  const id = `${key}-${gender}`
  if (prefetched.has(id)) return
  prefetched.add(id)
  const img = new Image()
  img.sizes = ART_SIZES
  img.srcset = art(key, gender).srcSet
}

const number = (i: number) => String(i + 1).padStart(2, '0')

export default function Classes() {
  const { t } = useLocale()
  const [active, setActive] = useState<ClassKey>('runeguard')
  const [gender, setGender] = useState<Gender>('f')
  const tabRefs = useRef<Partial<Record<ClassKey, HTMLButtonElement | null>>>({})

  const index = CLASS_KEYS.indexOf(active)
  const current = t.classes.items[active]
  const image = art(active, gender)

  const select = (key: ClassKey) => {
    setActive(key)
    genders.forEach((g) => prefetch(key, g))
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = index
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % CLASS_KEYS.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index - 1 + CLASS_KEYS.length) % CLASS_KEYS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = CLASS_KEYS.length - 1
    else return
    e.preventDefault()
    const key = CLASS_KEYS[next]
    select(key)
    tabRefs.current[key]?.focus()
  }

  return (
    <section id="classes" aria-labelledby="classes-title" className="border-y border-rule bg-sheet">
      <div className="section">
        <SectionHead id="classes-title" number={2} name={t.nav.classes} title={t.classes.title} lead={t.classes.lead} />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16">
          <div
            role="tablist"
            aria-label={t.classes.listLabel}
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="grid grid-cols-2 gap-x-6 border-t border-rule sm:grid-cols-5 lg:grid-cols-1"
          >
            {CLASS_KEYS.map((key, i) => {
              const selected = key === active
              return (
                <button
                  key={key}
                  ref={(el) => {
                    tabRefs.current[key] = el
                  }}
                  type="button"
                  role="tab"
                  id={`class-tab-${key}`}
                  aria-selected={selected}
                  aria-controls="class-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(key)}
                  onPointerEnter={() => genders.forEach((g) => prefetch(key, g))}
                  className={`flex min-h-12 cursor-pointer items-baseline gap-3 border-b border-rule text-left transition-colors ${
                    selected ? 'text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  <span className={`font-mono text-xs ${selected ? 'text-teal' : ''}`}>{number(i)}</span>
                  <span className={`font-serif text-lg ${selected ? 'font-semibold' : ''}`}>
                    {t.classes.items[key].name}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            id="class-panel"
            role="tabpanel"
            aria-labelledby={`class-tab-${active}`}
            className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center"
          >
            <div className="order-2 sm:order-1">
              <p className="font-mono text-sm text-teal">
                {number(index)} / {CLASS_KEYS.length}
              </p>
              <h3 className="mt-2 font-serif text-5xl font-medium tracking-[-0.01em] sm:text-6xl">{current.name}</h3>
              <p className="mt-6 label">{t.classes.focusLabel}</p>
              <p className="mt-1 text-lg font-medium">{current.focus}</p>
              <p className="mt-5 text-ink-soft">{current.summary}</p>

              <div role="group" aria-label={t.classes.genderLabel} className="mt-8 inline-flex border border-ink/70">
                {genders.map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={gender === g}
                    onClick={() => setGender(g)}
                    className={`min-h-11 cursor-pointer px-5 text-sm transition-colors ${
                      gender === g ? 'bg-ink text-paper' : 'text-ink hover:bg-paper-deep'
                    }`}
                  >
                    {t.classes.gender[g]}
                  </button>
                ))}
              </div>
            </div>

            <div className="order-1 mx-auto w-full max-w-[26rem] sm:order-2">
              <img
                key={`${active}-${gender}`}
                src={image.src}
                srcSet={image.srcSet}
                sizes={ART_SIZES}
                alt={t.classes.artAlt(current.name, t.classes.gender[gender])}
                width={900}
                height={1200}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
