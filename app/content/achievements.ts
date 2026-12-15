export interface Achievement {
  /** Path of a dedicated case-study page, when there is one. */
  caseStudy?: string
  title: string
  context: string
  period?: string
  problem: string
  role: string
  stakeholders: string
  result: string
}

// No client names. LogiBOP and SteriBOP are named, as everywhere else on the site.
export const achievements: Achievement[] = [
  {
    title: "LogiBOP, logiciel métier en milieu hospitalier",
    context: "Santé",
    period: "Depuis 2024",
    problem:
      "Préparer les interventions chirurgicales plus vite et avec moins d'erreurs, puis déployer la solution dans plusieurs établissements.",
    role: "Co-pilotage du produit, côté déploiement multi-sites et mise en production ; rédaction du Plan d'Assurance Sécurité (exigences HDS).",
    stakeholders: "Établissements hospitaliers, utilisateurs métier, équipe interne.",
    result:
      "2 établissements en production, 2 en déploiement. Temps de préparation divisé par 2 et erreurs divisées par 10, sur environ 60 000 interventions par an.",
  },
  {
    title: "Adoption de l'IA générative en entreprise",
    context: "Adoption IA",
    period: "2026",
    problem:
      "Déployer l'IA générative auprès des équipes sans perdre le contrôle des coûts, des accès et de la gouvernance des usages.",
    role: "Pilotage de l'adoption : choix des modèles, création des workflows, étude et présentation des options de déploiement.",
    stakeholders: "CODIR, responsable cybersécurité, une trentaine d'utilisateurs.",
    result:
      "Étude présentée au CODIR, et démonstrateur hybride réalisé : passerelle LiteLLM, comptes nominatifs, budgets par utilisateur.",
    caseStudy: "/projets/adoption-ia",
  },
  {
    title: "SteriBOP, un POC pour arbitrer entre acheter et construire",
    context: "Aide à la décision",
    period: "2026",
    problem:
      "La direction devait choisir entre un logiciel de pilotage de production (MES) du marché et une solution développée en interne, sans visibilité suffisante pour trancher. Point de départ : un cahier des charges de 40 pages, également soumis à des prestataires extérieurs.",
    role: "Cadrage et pilotage de SteriBOP dès le POC, dont le but était de prouver la faisabilité et d'éclairer la décision.",
    stakeholders: "Direction, utilisateurs métier concernés.",
    result:
      "POC livré en 3 semaines : une décision appuyée sur une preuve concrète plutôt que sur des promesses commerciales.",
  },
  {
    title: "Plateforme de formation pour 6 000 apprenants",
    context: "Formation",
    period: "2018-2024",
    problem:
      "Faire vivre une plateforme utilisée par des équipes et des apprenants non techniques, simple à utiliser et à maintenir au quotidien.",
    role: "Conception, déploiement et pilotage pendant 6 ans : cadrage avec les utilisateurs, choix d'outils maintenables par des non-techniciens, DPO déclaré à la CNIL, formateur en relation client.",
    stakeholders: "Équipes de l'organisme de formation, environ 6 000 apprenants.",
    result:
      "Plateforme en service pour environ 6 000 apprenants, pensée pour que des non-techniciens s'en servent sans appeler le support tous les jours.",
  },
]
