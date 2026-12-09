import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { PageTitle } from "@/components/admin/ui";

export const metadata = { title: "Menu" };

const LINKS = [
  ["/admin/clients", "Clients"],
  ["/admin/depenses", "Dépenses"],
  ["/admin/rapports", "Rapports & export"],
  ["/admin/messages", "Messages"],
  ["/admin/factures/nouvelle", "Nouvelle facture"],
  ["/admin/parametres", "Paramètres"],
  ["/", "Voir le site"],
];

export default function Plus() {
  return (
    <>
      <PageTitle title="Menu" />
      <ul className="card divide-y divide-white/[0.06]">
        {LINKS.map(([href, l]) => (
          <li key={href}>
            <Link href={href} className="flex items-center justify-between px-5 py-4">
              <span className="text-white">{l}</span>
              <span className="text-gold-500">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <form action={logout} className="mt-6"><button className="btn-ghost w-full">Déconnexion</button></form>
    </>
  );
}
