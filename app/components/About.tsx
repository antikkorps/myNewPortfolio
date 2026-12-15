import type { ReactNode } from "react"
import { Link } from "react-router"
import { CvLink } from "./CvLink"
import { QuickLinks, type QuickLink } from "./QuickLinks"

const ABOUT_LINKS: QuickLink[] = [
  { to: "/projets", label: "Voir", title: "Mes réalisations" },
  { to: "/blog", label: "Lire", title: "Articles & notes" },
  { to: "/contact", label: "Discuter", title: "Me contacter" },
]

function Strong({ children }: { children: ReactNode }) {
  return <span className="font-medium text-neutral-900 dark:text-neutral-100">{children}</span>
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-accent">
      {children}
    </a>
  )
}

function CareerParagraphs() {
  return (
    <>
      <p>
        Mon parcours n&apos;est pas linéaire, et c&apos;est ce qui fait ma valeur. École de commerce
        (SKEMA Business School), puis <Strong>16 ans de management et de relation client</Strong> :
        direction d&apos;une entreprise de 10 salariés, management d&apos;équipes jusqu&apos;à 10
        personnes, animation d&apos;un réseau de prestataires sur 25 départements.
      </p>
      <p>
        En <Strong>2018</Strong>, reconversion vers le logiciel métier. Pendant six ans dans un
        organisme de formation, j&apos;ai été formateur en relation client, puis j&apos;ai conçu,
        déployé et piloté une plateforme utilisée par environ 6 000 apprenants, en tant que DPO
        déclaré à la CNIL.
      </p>
    </>
  )
}

function CurrentRoleParagraphs() {
  return (
    <>
      <p>
        Depuis, je pilote des <Strong>projets SI en santé et en formation</Strong>, du cadrage à la
        mise en production, à l&apos;interface des métiers, des équipes techniques et des
        prestataires. Aujourd&apos;hui, je travaille sur <Strong>LogiBOP</Strong> et{" "}
        <Strong>SteriBOP</Strong>, logiciels métier en milieu hospitalier, et sur{" "}
        <Strong>l&apos;adoption de l&apos;IA en entreprise</Strong> : réflexion sur les modèles,
        création des workflows, gouvernance des usages. Depuis 2025, je suis aussi cofondateur et
        Technology Lead d&apos;<Strong>IQON</Strong>, une startup d&apos;éducation à l&apos;IA.
      </p>
      <p>
        Mon terrain : cadrage, AMOA, cahier des charges, recette, comité de pilotage et conduite du
        changement, jusqu&apos;à la rédaction d&apos;un Plan d&apos;Assurance Sécurité en contexte
        HDS. Je prépare le <Strong>titre RNCP de chef de projet SI</Strong> (bac+4, Studi).
      </p>
    </>
  )
}

function CodeParagraphs() {
  return (
    <>
      <p>
        Le code reste mon moyen de comprendre et de prouver (mes outils sont sur la page{" "}
        <Link to="/tech-stacks" prefetch="intent" className="link-accent">
          Technologies
        </Link>
        ). J&apos;utilise{" "}
        <External href="https://www.anthropic.com/claude-code">Claude Code</External> au quotidien,
        et j&apos;ai écrit{" "}
        <Link to="/blog/gotk-proxy-cli-llm" prefetch="intent" className="link-accent">
          GoTK
        </Link>
        , un proxy CLI en Go qui réduit le bruit envoyé aux agents LLM : la sobriété en tokens
        devient une question de coûts dès qu&apos;on déploie l&apos;IA à l&apos;échelle d&apos;une
        équipe. À côté, un <Strong>DAW en Rust</Strong>, par goût des terrains exigeants.
      </p>
      <p>
        J&apos;auto-héberge la majorité de mes services (forge Git, photos, documents) et je
        m&apos;astreins à des pratiques de <Strong>security by design</Strong> jusque dans mes
        projets perso (
        <External href="https://www.sonarsource.com/products/sonarqube/">SonarQube</External>,{" "}
        <External href="https://www.zaproxy.org/">ZAP</External>,{" "}
        <External href="https://github.com/renovatebot/renovate">Renovate</External>, scans de
        secrets en CI). La souveraineté des données n&apos;est pas un sujet théorique quand on
        travaille en santé.
      </p>
    </>
  )
}

export default function About() {
  return (
    <main className="page-shell pt-24 sm:pt-28">
      <div className="mx-auto max-w-2xl px-6">
        <header className="mb-12">
          <p className="text-xs uppercase tracking-wider text-neutral-500">À propos</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Un parcours non linéaire
          </h1>
          <p className="mt-3 text-[15px] text-neutral-600 dark:text-neutral-400">
            Chef de projet SI et adoption IA, basé en France.
          </p>
          <CvLink className="mt-4" />
        </header>

        <div className="space-y-6 text-[17px] leading-relaxed text-neutral-700 dark:text-neutral-300">
          <CareerParagraphs />
          <CurrentRoleParagraphs />
          <CodeParagraphs />
          <p>
            Ce qui m&apos;intéresse : piloter des produits, des systèmes d&apos;information et
            l&apos;adoption de l&apos;IA là où les contraintes sont réelles, santé et environnements
            réglementés en tête. Le récit de la reconversion, avec ses détours, est dans{" "}
            <Link to="/blog/mon-parcours" prefetch="intent" className="link-accent">
              « Du face-à-face client au code »
            </Link>
            .
          </p>
        </div>

        <QuickLinks className="mt-16" links={ABOUT_LINKS} />
      </div>
    </main>
  )
}
