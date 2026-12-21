import versions from 'virtual:asset-versions'
import { stampAssets } from './stamp'

/** Versioned URL for a public image or clip. Also accepts a srcset string. */
export const asset = (pathOrSrcSet: string) => stampAssets(pathOrSrcSet, versions)
