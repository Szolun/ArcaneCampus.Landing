import type { ReactNode } from 'react'

// "02 — Classes", a rule, then the title: every section of the page opens the same way.
export default function SectionHead({
  number,
  name,
  title,
  lead,
  id,
}: {
  number: number
  name: string
  title: string
  lead?: ReactNode
  id: string
}) {
  return (
    <header>
      <p className="section-number">
        <span>
          {String(number).padStart(2, '0')} — {name}
        </span>
      </p>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}
