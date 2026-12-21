declare module 'virtual:asset-versions' {
  /** Public asset path (such as /images/ui/logo-200.webp) to a short hash of its content. */
  const versions: Record<string, string>
  export default versions
}
