import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { PageTitle } from "@/components/admin/ui";

export const metadata = { title: "Menu" };

const LINKS = [
  ["/admin/clients", "Clients", "Fiches, historique, chiffre d'affaires"],
  ["/admin/depenses", "Dépenses", "Hydrogène, entretien, assurance"],
  ["/admin/rapports", "Rapports & export", "Bilan mensuel, CSV comptable"],
  ["/admin/messages", "Messages", "Contact et partenaires"],
  ["/admin/factures/nouvelle", "Nouvelle facture", "Libre ou mensuelle"],
  ["/admin/parametres", "Paramètres", "Entreprise, tarifs, options du site"],
  ["/", "Voir le site", "seventaxi.fr"],
];

export default function Plus() {
  return (
    <>
      <PageTitle title="Menu" />
      <ul className="card divide-y divide-white/[0.06]">
        {LINKS.map(([href, l, d]) => (
          <li key={href}>
            <Link href={href} className="flex items-center justify-between px-5 py-4">
              <span><span className="block text-white">{l}</span><span className="text-xs text-ink-400">{d}</span></span>
              <span className="text-gold-500">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <form action={logout} className="mt-6"><button className="btn-ghost w-full">Déconnexion</button></form>
    </>
  );
}
