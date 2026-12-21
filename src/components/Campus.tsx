import { useLocale } from '../i18n/useLocale'
import { PLATE_KEYS } from '../i18n/content'
import SectionHead from './SectionHead'

export default function Campus() {
  const { t } = useLocale()

  return (
    <section id="campus" aria-labelledby="campus-title" className="section">
      <SectionHead id="campus-title" number={3} name={t.nav.campus} title={t.campus.title} lead={t.campus.lead} />

      <ol className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {PLATE_KEYS.map((key, i) => {
          const plate = t.campus.plates[key]
          return (
            <li key={key}>
              <figure>
                <a
                  href={`/images/campus/${key}-1600.webp`}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${plate.title}. ${t.campus.open}`}
                  className="plate block transition-colors hover:border-ink-soft"
                >
                  <img
                    src={`/images/campus/${key}-900.webp`}
                    srcSet={`/images/campus/${key}-900.webp 900w, /images/campus/${key}-1600.webp 1600w`}
                    sizes="(min-width: 768px) 560px, 100vw"
                    alt={plate.alt}
                    width={900}
                    height={506}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-video w-full object-cover"
                  />
                </a>
                <figcaption className="mt-4 grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-2">
                  <span className="font-mono text-xs leading-7 tracking-[0.12em] text-ink-soft uppercase">
                    Fig. {i + 2}
                  </span>
                  <span>
                    <span className="font-serif text-xl font-medium">{plate.title}</span>
                    <span className="mt-1 block text-ink-soft">{plate.caption}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
