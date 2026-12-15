import type { MetaFunction } from "react-router"
import About from "~/components/About"
import { pageMeta } from "~/lib/seo"

export const meta: MetaFunction = () =>
  pageMeta({
    title: "À propos",
    description:
      "Parcours de Franck Vienot : 16 ans de management et de relation client, reconversion en 2018, pilotage SI en santé et en formation, adoption de l'IA en entreprise.",
    path: "/a-propos",
  })

export default function AboutPage() {
  return <About />
}
