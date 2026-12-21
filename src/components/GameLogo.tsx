import { asset } from '../asset'
// The official Arcane Campus logo, the same art the game shows on its title screen.
export default function GameLogo({
  className,
  priority = false,
  sizes = '(min-width: 768px) 400px, 70vw',
}: {
  className?: string
  priority?: boolean
  sizes?: string
}) {
  return (
    <img
      src={asset('/images/ui/logo-480.webp')}
      srcSet={asset('/images/ui/logo-200.webp 200w, /images/ui/logo-480.webp 480w, /images/ui/logo-800.webp 800w')}
      sizes={sizes}
      alt="Arcane Campus"
      width={1009}
      height={720}
      fetchPriority={priority ? 'high' : undefined}
      className={className}
    />
  )
}
