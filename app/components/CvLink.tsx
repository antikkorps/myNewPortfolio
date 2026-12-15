import { FileText } from "lucide-react"
import { CV_URL } from "~/lib/site"

export function CvLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={CV_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm font-medium link-accent ${className}`}
    >
      <FileText size={16} aria-hidden />
      Télécharger mon CV (PDF)
    </a>
  )
}
