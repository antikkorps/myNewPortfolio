import { Link } from "react-router"
import type { Achievement } from "~/content/achievements"

const FIELDS: { key: "problem" | "role" | "stakeholders" | "result"; label: string }[] = [
  { key: "problem", label: "Problème" },
  { key: "role", label: "Rôle" },
  { key: "stakeholders", label: "Parties prenantes" },
  { key: "result", label: "Résultat" },
]

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  const { title, context, period } = achievement
  return (
    <article className="border-b border-neutral-200 py-6 last:border-b-0 dark:border-neutral-800">
      <p className="blog-ui text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        {period ? `${context} · ${period}` : context}
      </p>
      <h3 className="mt-1 text-lg font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
      <dl className="mt-3 grid gap-x-4 gap-y-2 text-[15px] leading-relaxed sm:grid-cols-[9rem_1fr]">
        {FIELDS.map(({ key, label }) => (
          <div key={key} className="contents">
            <dt className="text-neutral-500 dark:text-neutral-400">{label}</dt>
            <dd className="text-neutral-700 dark:text-neutral-300">{achievement[key]}</dd>
          </div>
        ))}
      </dl>
      {achievement.caseStudy ? (
        <Link
          to={achievement.caseStudy}
          prefetch="intent"
          className="link-accent mt-3 inline-block text-sm font-medium"
        >
          Lire l&apos;étude de cas
        </Link>
      ) : null}
    </article>
  )
}
