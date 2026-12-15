// The home page shows a hand-picked selection rather than the latest posts,
// so technical notes do not crowd out the articles that match the positioning.
export function pickFeatured<T extends { featured?: boolean }>(posts: T[], limit: number): T[] {
  const featured = posts.filter((p) => p.featured)
  const rest = posts.filter((p) => !p.featured)
  return [...featured, ...rest].slice(0, limit)
}
