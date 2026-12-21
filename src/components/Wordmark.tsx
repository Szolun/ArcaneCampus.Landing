// The name set in type, like the masthead of a printed prospectus: no badge, no gradient.
export default function Wordmark({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <span
      className={`font-serif leading-none font-medium tracking-[-0.01em] whitespace-nowrap text-ink ${
        size === 'lg' ? 'text-3xl' : 'text-xl sm:text-[1.4rem]'
      }`}
    >
      Arcane Campus
    </span>
  )
}
