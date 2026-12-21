import { useRef, useState, type KeyboardEvent } from 'react'
import { useLocale } from '../i18n/useLocale'
import { CLASS_KEYS, type ClassKey, type Gender } from '../i18n/content'
import { asset } from '../asset'

const genders: Gender[] = ['f', 'm']

const art = (key: ClassKey, gender: Gender) => ({
  src: asset(`/images/classes/${key}-${gender}-900.webp`),
  srcSet: asset(`/images/classes/${key}-${gender}-480.webp 480w, /images/classes/${key}-${gender}-900.webp 900w`),
})

const ART_SIZES = '(min-width: 1024px) 480px, (min-width: 640px) 440px, 90vw'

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
    <section id="classes" aria-labelledby="classes-title" className="relative isolate overflow-hidden bg-abyss text-cloud">
      <img
        src={asset('/images/scenes/courtyard-1600.webp')}
        srcSet={asset('/images/scenes/courtyard-960.webp 960w, /images/scenes/courtyard-1600.webp 1600w')}
        sizes="100vw"
        alt=""
        width={1600}
        height={1001}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-abyss/75" aria-hidden="true" />

      <div className="shell py-20 md:py-24">
        <header data-reveal className="text-center">
          <h2 id="classes-title" className="font-game text-4xl text-white sm:text-5xl">
            {t.classes.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-haze">{t.classes.lead}</p>
        </header>

        <div
          role="tablist"
          aria-label={t.classes.listLabel}
          onKeyDown={onKeyDown}
          data-reveal
          className="mx-auto mt-10 grid max-w-5xl grid-cols-5 gap-x-2 gap-y-4 sm:gap-x-3 md:grid-cols-10"
        >
          {CLASS_KEYS.map((key) => {
            const selected = key === active
            const name = t.classes.items[key].name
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
                className="group flex cursor-pointer flex-col items-center gap-1.5"
              >
                <span
                  className={`block aspect-square w-full overflow-hidden rounded-[4px] border-2 bg-panel transition-[border-color,transform,box-shadow] duration-200 ${
                    selected
                      ? '-translate-y-1 border-gilt shadow-[0_6px_16px_rgb(8_17_43/0.6)]'
                      : 'border-cloud/15 group-hover:-translate-y-1 group-hover:border-gilt/60'
                  }`}
                >
                  <img
                    src={asset(`/images/classes/${key}-${gender}-head.webp`)}
                    alt=""
                    width={192}
                    height={192}
                    loading="lazy"
                    className={`size-full object-cover transition-opacity ${selected ? '' : 'opacity-70 group-hover:opacity-100'}`}
                  />
                </span>
                <span
                  className={`max-w-full font-game text-[0.68rem] leading-tight break-all sm:text-[0.78rem] sm:break-normal ${
                    selected ? 'text-gilt' : 'text-haze'
                  }`}
                >
                  {name}
                </span>
              </button>
            )
          })}
        </div>
        <div
          id="class-panel"
          role="tabpanel"
          aria-labelledby={`class-tab-${active}`}
          className="mt-10 grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12"
        >
          <div key={active} className="frame-game order-2 animate-fade-in bg-abyss/85 p-5 sm:p-7 lg:order-1">
            <p className="font-mono text-sm text-gilt">
              {number(index)} / {CLASS_KEYS.length}
            </p>
            <h3 className="mt-1 font-game text-5xl text-white">{current.name}</h3>
            <p className="mt-5 font-mono text-[0.7rem] tracking-[0.14em] text-gilt uppercase">{t.classes.focusLabel}</p>
            <p className="mt-1 font-body text-lg font-semibold text-sky">{current.focus}</p>
            <p className="mt-4 font-body text-cloud/90">{current.summary}</p>

            <div role="group" aria-label={t.classes.genderLabel} className="mt-7 inline-flex rounded-[4px] border border-gilt/50 p-1">
              {genders.map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={gender === g}
                  onClick={() => setGender(g)}
                  className={`min-h-10 cursor-pointer rounded-[3px] px-5 font-game tracking-wide transition-colors ${
                    gender === g ? 'bg-gilt text-abyss' : 'text-cloud hover:bg-cloud/10'
                  }`}
                >
                  {t.classes.gender[g]}
                </button>
              ))}
            </div>
          </div>

          <div className="order-1 mx-auto w-full max-w-[30rem] lg:order-2">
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
              className="aspect-[3/4] w-full animate-step-in object-contain drop-shadow-[0_18px_24px_rgb(8_17_43/0.55)]"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
