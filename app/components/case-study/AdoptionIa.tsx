import type { ReactNode } from "react"
import { Link } from "react-router"
import { QuickLinks, type QuickLink } from "~/components/QuickLinks"
import { OptionsTable } from "./OptionsTable"

const DEMO_URL = "https://github.com/antikkorps/ownGPT"

const LINKS: QuickLink[] = [
  { to: "/projets", label: "Voir", title: "Toutes les réalisations" },
  { to: "/blog/souverainete-ia-litellm", label: "Lire", title: "L'article sur la souveraineté" },
  { to: "/contact", label: "Discuter", title: "Me contacter" },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-semibold text-neutral-900 dark:text-neutral-100">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

function DemonstratorSection() {
  return (
    <Section title="Le démonstrateur">
      <p>
        Pour rendre l&apos;option hybride concrète, j&apos;ai construit un{" "}
        <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="link-accent">
          démonstrateur hybride
        </a>
        , publié sur GitHub et testé uniquement sur des données fictives. L&apos;outil (interface,
        comptes, historique, assistants métier) reste chez nous ; le moteur est loué via API chez
        des fournisseurs français, et reste interchangeable.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Open WebUI</strong> pour l&apos;interface, <strong>LiteLLM</strong> comme point
          d&apos;entrée unique pour le chat, les agents de code et les automatisations.
        </li>
        <li>
          Des <strong>clés et budgets par utilisateur</strong>, et des journaux d&apos;usage qui ne
          conservent pas le contenu des échanges.
        </li>
        <li>
          Des <strong>droits par groupe</strong> : les modèles accessibles dépendent du profil, et
          les outils capables d&apos;exécuter du code sur le serveur sont réservés aux
          administrateurs.
        </li>
        <li>Fournisseurs activés : Mistral et Scaleway.</li>
      </ul>
    </Section>
  )
}

export function AdoptionIaCaseStudy() {
  return (
    <main className="page-shell pt-24 sm:pt-28">
      <article className="mx-auto max-w-2xl px-6">
        <header className="mb-4">
          <p className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Étude de cas · Adoption IA · 2026
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-100">
            Adopter l&apos;IA générative sans perdre la main
          </h1>
        </header>
        <div className="text-[17px] leading-relaxed text-neutral-700 dark:text-neutral-300">
          <CaseStudyBody />
        </div>
        <QuickLinks className="mt-16" links={LINKS} />
      </article>
    </main>
  )
}

function CaseStudyBody() {
  return (
    <>
      <ContextAndOptions />
      <DemonstratorSection />
      <CostAndDecision />
      <Takeaways />
    </>
  )
}

function ContextAndOptions() {
  return (
    <>
      <Section title="Le contexte">
        <p>
          Une entreprise du secteur de la santé, une trentaine d&apos;utilisateurs concernés, et des
          usages de l&apos;IA générative à encadrer. Ma mission : proposer un cadre pour
          l&apos;adoption, du choix des modèles à la gouvernance des usages, et le présenter au
          CODIR et à la responsable cybersécurité.
        </p>
      </Section>
      <Section title="Les options étudiées">
        <OptionsTable />
        <p>
          Côté modèles, j&apos;ai testé Mistral via son API (Ministral, Mistral 4) et un modèle open
          source hébergé chez Scaleway. L&apos;argumentation complète est dans{" "}
          <Link to="/blog/souverainete-ia-litellm" prefetch="intent" className="link-accent">
            mon article sur la souveraineté
          </Link>
          .
        </p>
      </Section>
    </>
  )
}

function CostAndDecision() {
  return (
    <>
      <Section title="Le coût">
        <p>
          Hors infrastructure, j&apos;estime l&apos;option hybride à environ{" "}
          <strong>30 % moins cher</strong> qu&apos;un abonnement par siège. On paie à l&apos;usage,
          tout le monde n&apos;a pas le même volume, et les petits usages restent sur des modèles
          légers comme Ministral. Il faut y ajouter honnêtement le serveur et quelques heures de
          maintenance par mois.
        </p>
      </Section>
      <Section title="La décision">
        <p>
          Le CODIR a retenu l&apos;abonnement ChatGPT, pour la simplicité d&apos;un abonnement
          unique et parce que la formation suivie par les équipes était très centrée sur ce modèle.
          C&apos;est ce second point qui a fait pencher la balance. L&apos;arbitrage se comprend :
          un fournisseur, une facture et aucune exploitation, c&apos;est un vrai avantage pour une
          structure de cette taille.
        </p>
      </Section>
    </>
  )
}

function Takeaways() {
  return (
    <Section title="Ce que j'en retiens">
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>La simplicité est un critère à part entière</strong>, pas un détail : elle doit
          figurer dans la grille dès le départ, au même titre que le coût et la souveraineté.
        </li>
        <li>
          <strong>La formation oriente la décision.</strong> Des équipes formées sur un seul produit
          le choisissent naturellement : former à une pratique plutôt qu&apos;à un outil, c&apos;est
          garder les options ouvertes.
        </li>
        <li>
          <strong>Un démonstrateur qui tourne vaut mieux qu&apos;un schéma.</strong> Il montre ce
          qu&apos;une option demande vraiment, y compris à exploiter.
        </li>
        <li>
          <strong>Le travail reste utile.</strong> Les règles de gouvernance (comptes nominatifs,
          données autorisées) valent aussi pour un abonnement, et le démonstrateur reste disponible
          si les besoins évoluent.
        </li>
      </ul>
    </Section>
  )
}
