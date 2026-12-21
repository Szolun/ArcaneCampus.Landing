import { useRef, useState, type KeyboardEvent } from 'react'
import { useLocale } from '../i18n/useLocale'
import type { PlatformKey } from '../i18n/content'
import SectionHead from './SectionHead'

const platforms: PlatformKey[] = ['windows', 'linux']

export default function Requirements() {
  const { t } = useLocale()
  const r = t.requirements
  const [active, setActive] = useState<PlatformKey>('windows')
  const tabRefs = useRef<Partial<Record<PlatformKey, HTMLButtonElement | null>>>({})

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const next = platforms[(platforms.indexOf(active) + 1) % platforms.length]
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="requirements" aria-labelledby="requirements-title" className="border-t border-gilt/20 bg-deep">
      <div className="section">
        <SectionHead id="requirements-title" name={t.nav.requirements} title={r.title} lead={r.lead} />

        <div data-reveal className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <div role="tablist" aria-label={r.tabsLabel} onKeyDown={onKeyDown} className="flex gap-6 border-b border-cloud/20">
              {platforms.map((p) => (
                <button
                  key={p}
                  ref={(el) => {
                    tabRefs.current[p] = el
                  }}
                  type="button"
                  role="tab"
                  id={`req-tab-${p}`}
                  aria-selected={active === p}
                  aria-controls="req-panel"
                  tabIndex={active === p ? 0 : -1}
                  onClick={() => setActive(p)}
                  className={`-mb-px min-h-12 cursor-pointer border-b-2 font-game text-xl transition-colors ${
                    active === p ? 'border-gilt text-white' : 'border-transparent text-haze hover:text-cloud'
                  }`}
                >
                  {r.tabs[p].name}
                </button>
              ))}
            </div>
            <div id="req-panel" role="tabpanel" aria-labelledby={`req-tab-${active}`}>
              <table className="w-full text-left">
                <caption className="pt-5 pb-2 text-left label">{r.minimum}</caption>
                <tbody>
                  {r.tabs[active].reqs.map((req) => (
                    <tr key={req.label} className="border-b border-cloud/10">
                      <th scope="row" className="w-2/5 py-3.5 pr-4 align-top font-normal text-haze">
                        {req.label}
                      </th>
                      <td className="py-3.5 font-semibold text-cloud">{req.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-6">
            <div className="frame-game bg-abyss/60 p-4">
              <h3 className="label">{r.priceTitle}</h3>
              <p className="mt-1 font-game text-3xl text-white">{r.price}</p>
              <p className="mt-1 text-haze">{r.priceNote}</p>
            </div>
            <div className="frame-game bg-abyss/60 p-4">
              <h3 className="label">{r.langsTitle}</h3>
              <ul className="mt-3 space-y-1">
                {r.langs.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div className="frame-game bg-abyss/60 p-4">
              <h3 className="label">{r.steamTitle}</h3>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-haze">
                {r.steamFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
