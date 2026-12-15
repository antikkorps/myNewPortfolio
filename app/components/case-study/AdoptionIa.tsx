import type { ReactNode } from "react"
import { Link } from "react-router"
import { QuickLinks, type QuickLink } from "~/components/QuickLinks"

const DEMO_URL = "https://github.com/antikkorps/ownGPT"

const LINKS: QuickLink[] = [
  { to: "/projets", label: "Voir", title: "Toutes les réalisations" },
  { to: "/blog/souverainete-ia-litellm", label: "Lire", title: "L'article sur la souveraineté" },
  { to: "/contact", label: "Discuter", title: "Me contacter" },
]

const OPTIONS = [
  {
    name: "Abonnement ChatGPT Team",
    pros: "Un fournisseur, une facture, rien à exploiter.",
    cons: "Données traitées par OpenAI ; coût fixe par siège, quel que soit l'usage.",
  },
  {
    name: "Hybride derrière une passerelle",
    pros: "Comptes nominatifs, budgets, routage par usage, modèles interchangeables.",
    cons: "Un serveur à exploiter, quelques heures de maintenance par mois.",
  },
  {
    name: "Tout auto-hébergé",
    pros: "Aucune donnée ne sort.",
    cons: "Matériel coûteux, modèles moins performants, exploitation lourde.",
  },
]

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-semibold text-neutral-900 dark:text-neutral-100">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

function OptionsTable() {
  return (
    <table className="w-full text-left text-[15px]">
      <thead className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        <tr>
          <th className="py-2 pr-4 font-medium">Option</th>
          <th className="py-2 pr-4 font-medium">Pour</th>
          <th className="py-2 font-medium">Contre</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {OPTIONS.map((o) => (
          <tr key={o.name} className="align-top">
            <th
              scope="row"
              className="py-3 pr-4 font-medium text-neutral-900 dark:text-neutral-100"
            >
              {o.name}
            </th>
            <td className="py-3 pr-4">{o.pros}</td>
            <td className="py-3">{o.cons}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function DemonstratorSection() {
  return (
    <Section title="Le démonstrateur">
      <p>
        Pour que la direction juge sur pièce, j&apos;ai construit un{" "}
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
        <li>Mistral et Scaleway en fournisseurs, les autres désactivés.</li>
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
      <Section title="Le contexte">
        <p>
          Une entreprise du secteur de la santé, une trentaine d&apos;utilisateurs concernés, et des
          usages de l&apos;IA générative qui se développaient déjà, souvent sur des comptes
          personnels. Ma mission : proposer un cadre pour l&apos;adoption, du choix des modèles à la
          gouvernance des usages, et le présenter au CODIR et à la responsable cybersécurité.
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
      <DemonstratorSection />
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
          unique. C&apos;est un arbitrage légitime : un fournisseur, une facture et aucune
          exploitation, c&apos;est un vrai avantage pour une structure de cette taille.
        </p>
      </Section>
      <Section title="Ce que j'en retiens">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>La simplicité est un critère à part entière</strong>, pas un détail : elle doit
            figurer dans la grille dès le départ, au même titre que le coût et la souveraineté.
          </li>
          <li>
            <strong>Un démonstrateur qui tourne vaut mieux qu&apos;un schéma.</strong> Il a permis à
            la direction de juger sur pièce plutôt que sur des promesses.
          </li>
          <li>
            <strong>Le travail reste utile.</strong> Les règles de gouvernance (comptes nominatifs,
            données autorisées) s&apos;appliquent aussi à un abonnement, et l&apos;option hybride
            reste prête si les volumes ou les exigences changent.
          </li>
        </ul>
      </Section>
    </>
  )
}
