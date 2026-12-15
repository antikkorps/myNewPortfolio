import type { MetaFunction } from "react-router"
import { motion } from "motion/react"
import { useState } from "react"
import { AchievementCard } from "~/components/AchievementCard"
import { containerVariants, ProjectRow } from "~/components/ProjectRow"
import { VideoDialog } from "~/components/VideoDialog"
import { achievements } from "~/content/achievements"
import { projects, type Project } from "~/content/projects"
import { pageMeta } from "~/lib/seo"

export const meta: MetaFunction = () =>
  pageMeta({
    title: "Réalisations et projets",
    description:
      "Réalisations de Franck Vienot en pilotage SI et adoption de l'IA (santé, formation), puis projets web et outils personnels.",
    path: "/projets",
  })

const projectCount = (n: number) => `${n} projet${n > 1 ? "s" : ""}`

function SectionHeader({ title, countLabel }: { title: string; countLabel: string }) {
  return (
    <div className="mb-4 flex items-baseline justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
      <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{title}</h2>
      <span className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        {countLabel}
      </span>
    </div>
  )
}

function ProjectSection(props: {
  title: string
  items: Project[]
  onPlayVideo: (p: Project) => void
  className?: string
}) {
  return (
    <section className={props.className}>
      <SectionHeader title={props.title} countLabel={projectCount(props.items.length)} />
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        {props.items.map((p) => (
          <ProjectRow key={p.title} project={p} onPlayVideo={props.onPlayVideo} />
        ))}
      </motion.div>
    </section>
  )
}

export default function ProjetsPage() {
  const [activeVideo, setActiveVideo] = useState<Project | null>(null)
  const live = projects.filter((p) => p.status === "live")
  const toolsAndWip = projects.filter((p) => p.status === "tool" || p.status === "wip")
  const archived = projects.filter((p) => p.status === "archived")

  return (
    <main className="page-shell pt-24 sm:pt-28">
      <VideoDialog
        url={activeVideo?.videoUrl ?? null}
        title={activeVideo?.title ?? ""}
        onClose={() => setActiveVideo(null)}
      />
      <div className="mx-auto max-w-3xl px-6">
        <header className="mb-12">
          <p className="text-xs uppercase tracking-wider text-neutral-500">Réalisations</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Ce que j&apos;ai piloté et construit
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            D&apos;abord des cas de pilotage et d&apos;adoption, présentés par problème, rôle,
            parties prenantes et résultat. Ensuite les projets web et les outils que je développe,
            classés par état.
          </p>
        </header>

        <section className="mb-16">
          <SectionHeader title="Réalisations" countLabel={`${achievements.length} cas`} />
          {achievements.map((a) => (
            <AchievementCard key={a.title} achievement={a} />
          ))}
        </section>

        <ProjectSection
          className="mb-16"
          title="En ligne"
          items={live}
          onPlayVideo={setActiveVideo}
        />
        <ProjectSection
          className="mb-16"
          title="Outils & projets en cours"
          items={toolsAndWip}
          onPlayVideo={setActiveVideo}
        />
        <ProjectSection title="Archives" items={archived} onPlayVideo={setActiveVideo} />
      </div>
    </main>
  )
}
