import type { MetaFunction } from "react-router"
import { AdoptionIaCaseStudy } from "~/components/case-study/AdoptionIa"
import { pageMeta } from "~/lib/seo"

// The trailing underscore keeps this page out of the /projets layout: projets.tsx
// renders no <Outlet />, and the case study stands on its own.
export const meta: MetaFunction = () =>
  pageMeta({
    title: "Étude de cas : adopter l'IA générative en entreprise",
    description:
      "Comment j'ai instruit l'adoption de l'IA générative pour une trentaine d'utilisateurs : options étudiées, démonstrateur hybride LiteLLM, coûts, et la décision du CODIR.",
    path: "/projets/adoption-ia",
  })

export default function AdoptionIaPage() {
  return <AdoptionIaCaseStudy />
}
