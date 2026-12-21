/** Paths of files served from public/images and public/clips. */
const ASSET_PATH = /\/(?:images|clips)\/[\w./-]+\.(?:webp|png|jpe?g|svg|webm|mp4)/g

/** Adds `?v=<content hash>` to every asset path in `text`, so a changed file gets a new URL
 *  and browsers fetch it again instead of showing the cached copy. */
export function stampAssets(text: string, versions: Record<string, string>): string {
  return text.replace(ASSET_PATH, (path) => (versions[path] ? `${path}?v=${versions[path]}` : path))
}
