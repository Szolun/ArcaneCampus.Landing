import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import { PLATE_KEYS, type PlateKey } from '../i18n/content'
import SectionHead from './SectionHead'
import { asset } from '../asset'

// A still from the same window, shown until the clip has loaded. The character sheet has no screenshot on Steam.
const posters: Partial<Record<PlateKey, string>> = {
  creation: asset('/images/campus/creation-900.webp'),
  battle: asset('/images/campus/battle-900.webp'),
  daily: asset('/images/campus/daily-900.webp'),
  pets: asset('/images/campus/pets-900.webp'),
  guild: asset('/images/campus/guild-900.webp'),
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A short looping clip that only loads and plays while it is on screen. Muted, so browsers allow autoplay.
function Clip({ name, label, pause, play }: { name: PlateKey; label: string; pause: string; play: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(reducedMotion)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '200px' })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (visible && !paused) {
      if (video.preload !== 'auto') video.preload = 'auto'
      video.play().catch(() => setPaused(true))
    } else {
      video.pause()
    }
  }, [visible, paused])

  return (
    <div className="group relative overflow-hidden rounded-[4px] border border-gilt/30 bg-panel transition-colors duration-300 hover:border-gilt">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload={posters[name] ? 'none' : 'metadata'}
        poster={posters[name]}
        aria-label={label}
        width={960}
        height={540}
        className="block aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
        <source src={asset(`/clips/${name}.webm`)} type="video/webm" />
        <source src={asset(`/clips/${name}.mp4`)} type='video/mp4; codecs="hvc1"' />
      </video>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? `${play}: ${label}` : `${pause}: ${label}`}
        className={
          paused
            ? 'absolute inset-0 flex cursor-pointer items-center justify-center bg-abyss/20 transition-colors hover:bg-abyss/5'
            : 'absolute right-2 bottom-2 flex size-11 cursor-pointer items-center justify-center rounded-full bg-abyss/70 text-cloud opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100'
        }
      >
        {paused ? (
          <span className="flex size-16 items-center justify-center rounded-full border-2 border-gilt bg-abyss/75 text-gilt transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
          </span>
        ) : (
          <Pause className="size-5 fill-current" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}

export default function Campus() {
  const { t } = useLocale()

  return (
    <section id="campus" aria-labelledby="campus-title" className="border-t border-gilt/20 bg-deep">
      <div className="section">
        <SectionHead id="campus-title" name={t.nav.campus} title={t.campus.title} lead={t.campus.lead} />

        <ol className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {PLATE_KEYS.map((key, i) => {
            const plate = t.campus.plates[key]
            return (
              <li key={key} data-reveal style={{ ['--d' as string]: `${(i % 2) * 120}ms` }}>
                <figure>
                  <Clip name={key} label={plate.title} pause={t.campus.pause} play={t.campus.play} />
                  <figcaption className="mt-4">
                    <span className="font-game text-xl text-white">{plate.title}</span>
                    <span className="mt-1 block text-haze">{plate.caption}</span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
