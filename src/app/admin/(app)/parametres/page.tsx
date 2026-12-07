import { updateSettings } from "@/app/admin/actions";
import { getSettings } from "@/lib/settings";
import { PageTitle, Section } from "@/components/admin/ui";
import { SaveButton } from "@/components/admin/SaveButton";

export const metadata = { title: "Paramètres" };

export default async function Parametres() {
  const s = await getSettings();
  const F = ({ name, label, value, type = "text", hint }: { name: string; label: string; value: string | number; type?: string; hint?: string }) => (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} step={type === "number" ? "0.01" : undefined} defaultValue={value} className="field-sm" />
      {hint && <p className="mt-1 text-[11px] text-ink-400">{hint}</p>}
    </div>
  );
  const T = ({ name, label, checked, hint }: { name: string; label: string; checked: boolean; hint: string }) => (
    <label className="flex items-start gap-3 border border-white/10 p-4">
      <input type="checkbox" name={name} defaultChecked={checked} className="mt-1 size-4 accent-gold-500" />
      <span><span className="block text-sm text-white">{label}</span><span className="text-xs text-ink-400">{hint}</span></span>
    </label>
  );

  return (
    <>
      <PageTitle title="Paramètres" sub="Ces informations apparaissent sur le site, les factures et les mentions légales." />
      <form action={updateSettings} className="space-y-6">
        <Section title="Options du site">
          <div className="grid gap-3 p-5 md:grid-cols-3">
            <T name="acceptingBookings" label="Réservations en ligne ouvertes" checked={s.features.acceptingBookings} hint="Décochez pendant vos congés." />
            <T name="pmrEnabled" label="Afficher l'offre PMR" checked={s.features.pmrEnabled} hint="Mobilité réduite (fauteuil pliant dans le coffre) : blocs PMR sur tout le site." />
            <T name="onlinePaymentEnabled" label="Proposer le paiement en ligne" checked={s.features.onlinePaymentEnabled} hint="Option « paiement en ligne » dans le formulaire." />
          </div>
        </Section>

        <Section title="Entreprise">
          <div className="grid gap-4 p-5 md:grid-cols-3">
            <F name="tradeName" label="Nom commercial" value={s.company.tradeName} />
            <F name="legalName" label="Raison sociale / nom" value={s.company.legalName} />
            <F name="siret" label="SIRET" value={s.company.siret} />
            <F name="address" label="Adresse" value={s.company.address} />
            <F name="vatNumber" label="N° TVA intracom." value={s.company.vatNumber} />
            <F name="licence" label="N° autorisation de stationnement" value={s.company.licence} />
            <F name="email" label="E-mail" value={s.company.email} type="email" />
            <F name="phone" label="Téléphone" value={s.company.phone} />
            <F name="iban" label="IBAN (factures)" value={s.company.iban} />
          </div>
        </Section>

        <Section title="Facturation">
          <div className="grid gap-4 p-5 md:grid-cols-4">
            <div>
              <label className="label" htmlFor="vatMode">Régime de TVA</label>
              <select id="vatMode" name="vatMode" defaultValue={s.invoice.vatMode} className="field-sm">
                <option value="TVA">Assujetti à la TVA</option>
                <option value="FRANCHISE">Franchise en base (art. 293 B)</option>
              </select>
            </div>
            <F name="vatRate" label="Taux de TVA %" value={s.invoice.vatRate} type="number" hint="10 % pour le transport de voyageurs" />
            <F name="paymentTermsDays" label="Délai de paiement (jours)" value={s.invoice.paymentTermsDays} type="number" />
            <F name="footer" label="Pied de facture" value={s.invoice.footer} />
          </div>
        </Section>

        <Section title="Tarifs affichés">
          <div className="grid gap-4 p-5 md:grid-cols-4">
            <F name="cdgRiveDroite" label="CDG ↔ Paris rive droite" value={s.tariffs.cdgRiveDroite} type="number" />
            <F name="cdgRiveGauche" label="CDG ↔ Paris rive gauche" value={s.tariffs.cdgRiveGauche} type="number" />
            <F name="orlyRiveDroite" label="Orly ↔ Paris rive droite" value={s.tariffs.orlyRiveDroite} type="number" />
            <F name="orlyRiveGauche" label="Orly ↔ Paris rive gauche" value={s.tariffs.orlyRiveGauche} type="number" />
            <F name="extraPassenger" label="Supplément / passager (5e+)" value={s.tariffs.extraPassenger} type="number" />
            <F name="minimumFare" label="Minimum de course" value={s.tariffs.minimumFare} type="number" />
            <F name="bookingFee" label="Frais de réservation" value={s.tariffs.bookingFee} type="number" />
            <F name="monthlyRevenue" label="Objectif CA mensuel" value={s.goals.monthlyRevenue} type="number" />
          </div>
          <p className="border-t border-white/[0.07] px-5 py-3 text-xs text-ink-400">Vérifiez ces montants à chaque nouvel arrêté préfectoral (révision annuelle des tarifs taxis parisiens).</p>
        </Section>

        <div className="sticky bottom-20 flex justify-end lg:bottom-4"><SaveButton /></div>
      </form>
    </>
  );
}
