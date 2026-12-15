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

export function OptionsTable() {
  return (
    <table className="w-full text-left text-[15px]">
      <caption className="sr-only">Options de déploiement comparées</caption>
      <thead className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        <tr>
          <th scope="col" className="py-2 pr-4 font-medium">
            Option
          </th>
          <th scope="col" className="py-2 pr-4 font-medium">
            Pour
          </th>
          <th scope="col" className="py-2 font-medium">
            Contre
          </th>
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
