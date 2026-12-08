import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/site/PageHeader";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "Conditions générales de vente", alternates: { canonical: "/cgv" } };
export const dynamic = "force-dynamic";

export default async function Page() {
  const { company: c, tariffs: t } = await getSettings();
  return (
    <>
      <PageHeader kicker="CGV" title="Conditions générales de vente" />
      <Prose>
        <p>Les présentes conditions régissent les prestations de transport de personnes par taxi réalisées par {c.tradeName} ({c.legalName}{c.siret ? `, SIRET ${c.siret}` : ""}).</p>
        <h2>1. Réservation</h2>
        <p>La réservation s&apos;effectue par téléphone, WhatsApp ou via le formulaire du site. Une demande en ligne ne vaut réservation qu&apos;après confirmation par {c.tradeName} (appel, SMS, WhatsApp ou e-mail).</p>
        <h2>2. Prix</h2>
        <p>Les prix sont ceux fixés par arrêté de la Préfecture de Police de Paris : tarif au taximètre ou forfaits aéroports officiels. Un supplément de {t.extraPassenger.toFixed(2)} € par passager s&apos;applique à partir du 5e passager. Les devis pour longues distances ou mises à disposition sont communiqués avant la prestation.</p>
        <h2>3. Paiement</h2>
        <ul>
          <li>À bord : carte bancaire, sans contact, Apple Pay, Google Pay ou espèces.</li>
          <li>En ligne : via un lien de paiement sécurisé (prestataire certifié PCI-DSS) envoyé après confirmation du prix. Aucune donnée bancaire n&apos;est stockée par {c.tradeName}.</li>
          <li>Entreprises et hôtels partenaires : facturation mensuelle, paiement à {` `}30 jours par virement. Tout retard entraîne des pénalités au taux légal et une indemnité forfaitaire de 40 € pour frais de recouvrement.</li>
        </ul>
        <h2>4. Annulation</h2>
        <p>Annulation gratuite jusqu&apos;à 2 heures avant la prise en charge. En deçà, ou en cas d&apos;absence du client au lieu de rendez-vous, l&apos;approche peut être facturée. Un paiement en ligne est intégralement remboursé en cas d&apos;annulation dans les délais.</p>
        <h2>5. Attente et retards</h2>
        <p>Pour les arrivées en aéroport ou en gare, le vol ou le train est suivi et l&apos;heure de prise en charge adaptée. L&apos;attente est facturée selon le tarif réglementé.</p>
        <h2>6. Bagages et passagers</h2>
        <p>Le véhicule accepte jusqu&apos;à 7 passagers assis (hors chauffeur), ou 1 passager en fauteuil roulant et jusqu&apos;à 5 accompagnants. Le client indique le nombre de passagers et de bagages à la réservation ; le chauffeur peut refuser un chargement excédant la capacité du véhicule. Les enfants voyagent avec un dispositif de retenue adapté (siège enfant sur demande).</p>
        <h2>7. Droit de rétractation</h2>
        <p>Conformément à l&apos;article L.221-28 du Code de la consommation, le droit de rétractation ne s&apos;applique pas aux prestations de transport de passagers fournies à une date déterminée.</p>
        <h2>8. Réclamations et litiges</h2>
        <p>Toute réclamation peut être adressée à {c.email}. À défaut d&apos;accord amiable, le client peut saisir le médiateur de la consommation indiqué dans les mentions légales. Droit applicable : droit français.</p>
      </Prose>
    </>
  );
}
