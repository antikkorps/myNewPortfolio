// Frontmatter-only data for /blog (index, listing, sitemap, RSS, tags, og).
// Imports only the `frontmatter` named export from each .mdx via Vite glob —
// remark-mdx-frontmatter generates that export. Server-only file: the raw
// MDX text + components stay out of the client bundle.

interface RawFrontmatter {
  title?: string
  description?: string
  date?: string
  tags?: string[]
  readingTime?: number
  draft?: boolean
  featured?: boolean
  updated?: unknown
}

export interface PostMeta {
  slug: string
  title: string
  date: string
  description: string
  tags: string[]
  readingTime: number
  draft?: boolean
  featured?: boolean
  updated?: string
}

const frontmatterModules = import.meta.glob<RawFrontmatter>("../content/blog/*.mdx", {
  eager: true,
  import: "frontmatter",
})

// YAML turns an unquoted 2026-12-15 into a Date while a quoted one stays a
// string; accept both, and drop anything that is not a real calendar day so
// JSON-LD and the sitemap never get an invalid date.
export function frontmatterDate(value: unknown): string | undefined {
  const raw = value instanceof Date ? value.toISOString().slice(0, 10) : value
  if (typeof raw !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return undefined
  const parsed = new Date(`${raw}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return undefined
  // Rejects days JS would roll over, e.g. 2026-02-30 -> 2026-03-02.
  return parsed.toISOString().startsWith(raw) ? raw : undefined
}

export const lastModified = (p: { date: string; updated?: string }): string => p.updated ?? p.date

function slugFromPath(path: string): string {
  const m = path.match(/\/([^/]+)\.mdx$/)
  if (!m) throw new Error(`Cannot extract slug from ${path}`)
  return m[1]
}

// In dev we keep drafts so we can preview them while writing without
// publishing. In prod (and in tests, where NODE_ENV is "test") drafts are
// filtered out.
const showDrafts = process.env.NODE_ENV === "development"

export const postsMeta: PostMeta[] = Object.entries(frontmatterModules)
  .map(([path, fm]) => ({
    slug: slugFromPath(path),
    title: fm?.title ?? "",
    date: fm?.date ?? "",
    description: fm?.description ?? "",
    tags: Array.isArray(fm?.tags) ? fm.tags : [],
    readingTime: typeof fm?.readingTime === "number" ? fm.readingTime : 1,
    draft: fm?.draft === true,
    featured: fm?.featured === true,
    updated: frontmatterDate(fm?.updated),
  }))
  .filter((p) => showDrafts || !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPostMeta(slug: string): PostMeta | undefined {
  return postsMeta.find((p) => p.slug === slug)
}

export function getNeighborsMeta(slug: string): {
  prev: PostMeta | null
  next: PostMeta | null
} {
  const idx = postsMeta.findIndex((p) => p.slug === slug)
  if (idx === -1) return { prev: null, next: null }
  return {
    next: idx > 0 ? postsMeta[idx - 1] : null,
    prev: idx < postsMeta.length - 1 ? postsMeta[idx + 1] : null,
  }
}
