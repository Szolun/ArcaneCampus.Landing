import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { stampAssets } from './src/stamp'

const VIRTUAL = 'virtual:asset-versions'

// GitHub Pages lets browsers keep public files for hours, so a replaced image under the same
// name kept showing the old art. Each URL carries a hash of the file's content instead:
// unchanged files keep their cached copy, changed ones are fetched at once.
function assetVersions(): Plugin {
  const versions: Record<string, string> = {}
  return {
    name: 'asset-versions',
    configResolved({ publicDir }) {
      const walk = (dir: string): string[] =>
        readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
          e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
        )
      for (const folder of ['images', 'clips']) {
        for (const file of walk(join(publicDir, folder))) {
          const path = '/' + relative(publicDir, file).split(sep).join('/')
          versions[path] = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8)
        }
      }
    },
    resolveId: (id) => (id === VIRTUAL ? '\0' + VIRTUAL : undefined),
    load: (id) => (id === '\0' + VIRTUAL ? `export default ${JSON.stringify(versions)}` : undefined),
    // On the finished files: Vite writes the HTML late and rewrites its srcset attributes.
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        for (const file of Object.values(bundle)) {
          if (file.type === 'asset' && /\.(css|html)$/.test(file.fileName)) {
            file.source = stampAssets(String(file.source), versions)
          }
        }
      },
    },
  }
}

// Each page is its own HTML entry, so GitHub Pages serves /privacy/ without a SPA fallback.
export default defineConfig({
  plugins: [react(), tailwindcss(), assetVersions()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        privacy: 'privacy/index.html',
        terms: 'terms/index.html',
      },
    },
  },
})
