import { updateSettings } from "@/app/admin/actions";
import { getSettings } from "@/lib/settings";
import { PageTitle, Section } from "@/components/admin/ui";
import { SaveButton } from "@/components/admin/SaveButton";
import { PasswordForm } from "@/components/admin/PasswordForm";

export const metadata = { title: "Paramètres" };

export default async function Parametres() {
  const s = await getSettings();
  const F = ({ name, label, value, type = "text" }: { name: string; label: string; value: string | number; type?: string }) => (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} step={type === "number" ? "0.01" : undefined} defaultValue={value} className="field-sm" />
      
    </div>
  );
  const T = ({ name, label, checked }: { name: string; label: string; checked: boolean }) => (
    <label className="flex items-start gap-3 border border-white/10 p-4">
      <input type="checkbox" name={name} defaultChecked={checked} className="mt-1 size-4 accent-gold-500" />
      <span className="block text-sm text-white">{label}</span>
    </label>
  );

  return (
    <>
      <PageTitle title="Paramètres" />
      <form action={updateSettings} className="space-y-6">
        <Section title="Options du site">
          <div className="grid gap-3 p-5 md:grid-cols-3">
            <T name="acceptingBookings" label="Réservations en ligne ouvertes" checked={s.features.acceptingBookings} />
            <T name="pmrEnabled" label="Afficher l'offre PMR" checked={s.features.pmrEnabled} />
            <T name="onlinePaymentEnabled" label="Proposer le paiement en ligne" checked={s.features.onlinePaymentEnabled} />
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
            <F name="vatRate" label="Taux de TVA %" value={s.invoice.vatRate} type="number" />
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
            <F name="bookingFee" label="Réservation immédiate" value={s.tariffs.bookingFee} type="number" />
            <F name="bookingFeeAdvance" label="Réservation à l'avance" value={s.tariffs.bookingFeeAdvance} type="number" />
            <F name="monthlyRevenue" label="Objectif CA mensuel" value={s.goals.monthlyRevenue} type="number" />
          </div>
        </Section>

        <Section title="Compteur (prix au km et à l'heure)">
          <div className="grid gap-4 p-5 md:grid-cols-4">
            <F name="priseEnCharge" label="Prise en charge" value={s.tariffs.priseEnCharge} type="number" />
            <F name="kmA" label="Tarif A – €/km" value={s.tariffs.kmA} type="number" />
            <F name="kmB" label="Tarif B – €/km" value={s.tariffs.kmB} type="number" />
            <F name="kmC" label="Tarif C – €/km" value={s.tariffs.kmC} type="number" />
            <div className="hidden md:block" />
            <F name="hourA" label="Tarif A – €/heure" value={s.tariffs.hourA} type="number" />
            <F name="hourB" label="Tarif B – €/heure" value={s.tariffs.hourB} type="number" />
            <F name="hourC" label="Tarif C – €/heure" value={s.tariffs.hourC} type="number" />
          </div>
        </Section>

        <div className="sticky bottom-20 flex justify-end lg:bottom-4"><SaveButton /></div>
      </form>

      <Section title="Mot de passe" className="mt-6">
        <PasswordForm />
      </Section>
    </>
  );
}
