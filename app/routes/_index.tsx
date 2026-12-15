import type { MetaFunction } from "react-router"
import { Link, useLoaderData } from "react-router"
import { ArrowRight } from "lucide-react"
import { CvLink } from "~/components/CvLink"
import { QuickLinks, type QuickLink } from "~/components/QuickLinks"
import { pickFeatured } from "~/lib/featured"
import { formatDate } from "~/lib/format"
import { postsMeta } from "~/lib/posts-meta.server"
import { pageMeta } from "~/lib/seo"

export const meta: MetaFunction = () =>
  pageMeta({
    title: "Accueil",
    description:
      "Franck Vienot, chef de projet SI et adoption IA : logiciels métier en milieu hospitalier, adoption de l'IA générative en entreprise, plateformes de formation. Réalisations et articles.",
    path: "/",
  })

export async function loader() {
  return {
    selectedArticles: pickFeatured(postsMeta, 3).map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      date: p.date,
      readingTime: p.readingTime,
    })),
  }
}

// Technologies live on /tech-stacks; the home page leads with the job.
const focusAreas = [
  "Pilotage SI",
  "Adoption IA",
  "Produit",
  "Santé (HDS, RGPD)",
  "Gouvernance des usages",
]

const HOME_LINKS: QuickLink[] = [
  { to: "/projets", label: "Voir", title: "Mes réalisations" },
  { to: "/a-propos", label: "Découvrir", title: "Mon parcours" },
  { to: "/contact", label: "Discuter", title: "Me contacter" },
]

export default function Index() {
  const { selectedArticles } = useLoaderData<typeof loader>()

  return (
    <main className="page-shell pt-24 sm:pt-32">
      <div className="mx-auto max-w-2xl px-6">
        <header className="mb-10">
          <p className="text-xs uppercase tracking-wider text-neutral-500">Franck Vienot</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Chef de projet SI et{" "}
            <span className="text-[#2563eb] dark:text-[#60a5fa]">adoption IA</span>.
          </h1>
        </header>

        <p className="text-[17px] leading-relaxed text-neutral-700 dark:text-neutral-300">
          Je pilote des produits, des systèmes d&apos;information et l&apos;adoption de l&apos;IA en
          entreprise, en santé et en formation, du cadrage à la mise en production. Le code reste
          mon moyen de comprendre et de prouver.
        </p>

        <p className="mt-4 text-[17px] leading-relaxed text-neutral-700 dark:text-neutral-300">
          Aujourd&apos;hui :{" "}
          <Link to="/projets" prefetch="intent" className="link-accent">
            LogiBOP
          </Link>
          , logiciel métier en milieu hospitalier, et l&apos;adoption de l&apos;IA générative en
          entreprise. En perso :{" "}
          <Link to="/blog/gotk-proxy-cli-llm" prefetch="intent" className="link-accent">
            GoTK
          </Link>{" "}
          (CLI Go pour agents LLM), un DAW en Rust, et une infra self-hébergée (forge, photos,
          docs).
        </p>

        <CvLink className="mt-6" />

        <ul className="mt-10 flex flex-wrap gap-2">
          {focusAreas.map((area) => (
            <li
              key={area}
              className="rounded-full border border-neutral-200 px-2.5 py-0.5 text-xs text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
            >
              {area}
            </li>
          ))}
        </ul>

        <section className="mt-20">
          <div className="mb-6 flex items-baseline justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Articles choisis
            </h2>
            <Link
              to="/blog"
              prefetch="intent"
              className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-neutral-500 transition-colors hover:text-[#2563eb] dark:hover:text-[#60a5fa]"
            >
              Tout le blog <ArrowRight size={12} aria-hidden />
            </Link>
          </div>
          <ul className="space-y-7">
            {selectedArticles.map((post) => (
              <li key={post.slug}>
                <Link to={`/blog/${post.slug}`} prefetch="intent" className="group block">
                  <div className="flex items-baseline gap-3 text-xs uppercase tracking-wider text-neutral-500">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden>·</span>
                    <span>{post.readingTime} min</span>
                  </div>
                  <h3 className="mt-1 text-base font-medium text-neutral-900 transition-colors group-hover:text-[#2563eb] dark:text-neutral-100 dark:group-hover:text-[#60a5fa]">
                    {post.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {post.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <QuickLinks className="mt-20" links={HOME_LINKS} />
      </div>
    </main>
  )
}
