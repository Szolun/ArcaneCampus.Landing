import type { ReactNode } from 'react'

// Every section opens the same way: a small gilt label, the title in the game's display type and a short lead.
export default function SectionHead({
  name,
  title,
  lead,
  id,
  center = false,
}: {
  name: string
  title: string
  lead?: ReactNode
  id: string
  center?: boolean
}) {
  return (
    <header data-reveal className={center ? 'text-center' : undefined}>
      <p className="label">{name}</p>
      <h2 id={id} className="mt-3 text-4xl leading-tight text-white sm:text-5xl">
        {title}
      </h2>
      {lead && <p className={`mt-4 max-w-2xl text-lg text-haze ${center ? 'mx-auto' : ''}`}>{lead}</p>}
    </header>
  )
}
