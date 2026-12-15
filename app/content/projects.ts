export type Status = "live" | "archived" | "tool" | "wip"

export interface Project {
  title: string
  description: string
  technologies: string[]
  status: Status
  // Client and personal websites are grouped apart so products and tools lead the page.
  kind: "product" | "website"
  liveUrl?: string
  videoUrl?: string
  githubUrl?: string
  year?: string
}

export const projects: Project[] = [
  {
    title: "IQON",
    kind: "product",
    description:
      "Startup d'éducation à l'IA que j'ai cofondée, où je suis Technology Lead : architecture de la plateforme, POC, contribution au business plan et au pitch investisseurs. Plateforme LMS dockerisée en monorepo Nx, en pré-production.",
    technologies: ["Nx", "TypeScript", "Vue.js", "Astro", "Docker"],
    status: "wip",
    year: "2025",
    // No live link until the platform leaves pre-production.
    githubUrl: "https://github.com/antikkorps/lms_monorepo",
  },
  {
    title: "Docta-nm",
    kind: "product",
    description:
      "LLM entraîné de zéro avec PyTorch, à mémoire délocalisée dans les sources (PostgreSQL, fichiers) : le cœur ne mémorise aucun fait, il cherche, trie, confronte et répond en citant ses sources. Version 0.0.2 : 83 % de réponses exactes et justifiées sur le jeu de test.",
    technologies: ["Python", "PyTorch", "PostgreSQL", "LLM"],
    status: "wip",
    githubUrl: "https://github.com/antikkorps/docta-nm",
  },
  {
    title: "SCS Firearms",
    kind: "website",
    description:
      "Site e-commerce d'un armurier, secteur ultra réglementé. Nuxt / Fastify, PostgreSQL, paiements Stripe, médias sur bucket Scaleway, authentification TOTP et magic links. Tout est sur mesure, back-office d'administration compris.",
    technologies: ["Nuxt", "Fastify", "PostgreSQL", "Stripe", "Scaleway", "pnpm"],
    status: "wip",
    year: "2026",
  },
  {
    title: "L'Encre Humaine",
    kind: "website",
    description:
      "Site vitrine et boutique d'une consultante RH (conseil & serious games). Nuxt 4 / Nitro, CMS Directus, paiements Stripe Checkout, newsletter en double opt-in. Entièrement dockerisé et auto-hébergé : Caddy (TLS), PostgreSQL, sauvegardes chiffrées vers R2, CI Forgejo.",
    technologies: ["Nuxt", "Nitro", "Directus", "PostgreSQL", "Stripe", "Docker"],
    status: "live",
    liveUrl: "https://encrehumaine.fr",
    githubUrl: "https://github.com/antikkorps/encre_humaine",
    year: "2026",
  },
  {
    title: "LogiBOP",
    kind: "product",
    description:
      "Application de préparation des interventions chirurgicales pour environnement hospitalier. Quasar / Express, déployée sur Azure.",
    technologies: ["Quasar", "Express", "Azure", "Santé"],
    status: "live",
    videoUrl: "https://youtu.be/lM4MR00hEQo",
  },
  {
    title: "GoTK",
    kind: "product",
    description:
      "Proxy CLI en Go pour optimiser les sorties de commandes envoyées aux agents LLM. Réduit le bruit (ANSI, dedup, stack traces) avant qu'il n'atteigne le contexte du modèle.",
    technologies: ["Go", "CLI", "MCP"],
    status: "live",
    liveUrl: "https://antikkorps.github.io/GoTK/",
    githubUrl: "https://github.com/antikkorps/GoTK",
  },
  {
    title: "simpleClone",
    kind: "product",
    description:
      "Outil de synchronisation unidirectionnelle de dossiers pour Windows. Surveille un dossier source et réplique automatiquement les changements vers une destination (clé USB, etc.).",
    technologies: ["Python", "Windows"],
    status: "tool",
    githubUrl: "https://github.com/antikkorps/simpleClone",
  },
  {
    title: "auto-ftp",
    kind: "product",
    description:
      "Serveur FTP local zero-config packagé en exécutable Windows unique, conçu pour recevoir des fichiers depuis EasyVIEW tournant dans une VM VirtualBox.",
    technologies: ["Go", "Wails", "Windows"],
    status: "tool",
    githubUrl: "https://github.com/antikkorps/auto-ftp",
  },
  {
    title: "Eli CMS",
    kind: "product",
    description:
      "Headless CMS avec Custom Post Types dynamiques stockés en JSON — zéro migration par nouveau type de contenu. Koa.js + Drizzle (Postgres), front Nuxt 3.",
    technologies: ["Koa.js", "TypeScript", "PostgreSQL", "Drizzle", "Nuxt 3"],
    status: "wip",
    githubUrl: "https://github.com/antikkorps/eli-cms",
  },
  {
    title: "OPEx CRM",
    kind: "product",
    description:
      "CRM pensé pour la gestion des relations avec des établissements médicaux (hôpitaux, cliniques). Monorepo Vue 3 / Vuetify + Koa.js + PostgreSQL.",
    technologies: ["Vue.js", "Vuetify", "Koa.js", "PostgreSQL", "Socket.io"],
    status: "wip",
    githubUrl: "https://github.com/antikkorps/crm_monorepo",
  },
  {
    title: "La Kokosphere",
    kind: "website",
    description:
      "Site pour une hypnothérapeute, Astro + Tailwind + Sanity CMS, déployé sur Netlify.",
    technologies: ["Astro", "Tailwind", "Sanity CMS"],
    status: "live",
    liveUrl: "https://la-kokosphere.fr/",
    githubUrl: "https://github.com/antikkorps/la_kokosphere",
  },
  {
    title: "Sascha Fait des vidéos",
    kind: "website",
    description: "Portfolio pour un vidéaste, Remix + Tailwind, déployé sur Vercel.",
    technologies: ["Remix", "Tailwind"],
    status: "live",
    liveUrl: "https://saschafaitdesvideos.com/",
    githubUrl: "https://github.com/antikkorps/saschaFaitDesVideos_remix",
  },
  {
    title: "Ancien portfolio",
    kind: "website",
    description: "Version précédente du portfolio, faite en Astro.",
    technologies: ["Astro", "TypeScript"],
    status: "live",
    liveUrl: "https://dev2go.netlify.app/",
    githubUrl: "https://github.com/antikkorps/monPortefolio",
  },
  {
    title: "Le Site de l'asso",
    kind: "website",
    description: "Site pour une association fictive — exercice HTML/Bootstrap.",
    technologies: ["HTML", "Bootstrap"],
    status: "live",
    liveUrl: "https://lesitedelasso.netlify.app/",
    githubUrl: "https://github.com/antikkorps/leSiteDeLasso",
  },
  {
    title: "MaFormationImmo",
    kind: "website",
    description: "Site éditorial autour de l'offre de formation en immobilier.",
    technologies: ["WordPress", "PHP"],
    status: "archived",
    videoUrl: "",
  },
  {
    title: "SaveUsLife",
    kind: "website",
    description: "Magazine en ligne sur la thématique environnement.",
    technologies: ["WordPress", "Bootstrap"],
    status: "live",
    liveUrl: "https://save-us.life/",
  },
  {
    title: "Nouvelles Donnes Formation",
    kind: "website",
    description: "Site vitrine pour une entreprise de formation.",
    technologies: ["WordPress", "Bootstrap"],
    status: "archived",
    videoUrl: "https://youtu.be/Iaf64QI1xPU",
  },
  {
    title: "Nouvelles Donnes corporate",
    kind: "website",
    description: "Site corporate Wix/Velo pour une entreprise de formation.",
    technologies: ["Wix", "Velo"],
    status: "archived",
    videoUrl: "https://youtu.be/_UzeCw7OJBA",
  },
]
