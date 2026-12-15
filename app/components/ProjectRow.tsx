import { ExternalLink, Github, Play } from "lucide-react"
import { motion } from "motion/react"
import type { Project, Status } from "~/content/projects"

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
}

const statusConfig: Record<Status, { label: string; dot: string; aria: string }> = {
  live: {
    label: "En ligne",
    dot: "bg-emerald-500",
    aria: "Site en ligne",
  },
  archived: {
    label: "Archivé",
    dot: "bg-neutral-400 dark:bg-neutral-600",
    aria: "Site archivé",
  },
  tool: {
    label: "Outil",
    dot: "bg-sky-500",
    aria: "Outil / utilitaire",
  },
  wip: {
    label: "En développement",
    dot: "bg-amber-500",
    aria: "Projet en cours de développement",
  },
}

function StatusBadge({ status }: { status: Status }) {
  const { label, dot, aria } = statusConfig[status]
  return (
    <span
      className="blog-ui flex items-center gap-1.5 text-xs uppercase tracking-wider text-neutral-500"
      aria-label={aria}
    >
      <span aria-hidden className={`inline-block h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}

export function ProjectRow({
  project,
  onPlayVideo,
}: {
  project: Project
  onPlayVideo: (project: Project) => void
}) {
  return (
    <motion.article
      variants={itemVariants}
      className="group flex flex-col gap-3 border-b border-neutral-200 py-6 transition-colors last:border-b-0 hover:bg-white dark:border-neutral-800 dark:hover:bg-neutral-800/40"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-3">
            <StatusBadge status={project.status} />
            {project.year ? (
              <span className="text-xs text-neutral-500">· {project.year}</span>
            ) : null}
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            {project.title}
          </h3>
          <p className="mt-1 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {project.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-neutral-200 px-2 py-0.5 text-xs text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:ml-auto">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-neutral-700 transition-colors hover:text-[#2563eb] dark:text-neutral-300 dark:hover:text-[#60a5fa]"
            >
              <ExternalLink size={14} aria-hidden /> Live
            </a>
          ) : null}
          {project.videoUrl ? (
            <button
              type="button"
              onClick={() => onPlayVideo(project)}
              className="inline-flex items-center gap-1.5 text-neutral-700 transition-colors hover:text-[#2563eb] dark:text-neutral-300 dark:hover:text-[#60a5fa]"
            >
              <Play size={14} aria-hidden /> Démo vidéo
            </button>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-neutral-700 transition-colors hover:text-[#2563eb] dark:text-neutral-300 dark:hover:text-[#60a5fa]"
            >
              <Github size={14} aria-hidden /> Code source
            </a>
          ) : null}
          {project.status === "archived" && !project.videoUrl ? (
            <span className="text-xs italic text-neutral-500 dark:text-neutral-500">
              Démo vidéo à venir
            </span>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}
