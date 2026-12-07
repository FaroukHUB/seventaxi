import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/site/PageHeader";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "Politique de confidentialité (RGPD)", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function Page() {
  const { company: c } = await getSettings();
  return (
    <>
      <PageHeader kicker="RGPD" title="Politique de confidentialité" />
      <Prose>
        <h2>Responsable du traitement</h2>
        <p>{c.legalName}, {c.address} — {c.email}</p>
        <h2>Données collectées</h2>
        <p>Nom, téléphone, e-mail, adresses de prise en charge et de destination, date et heure, numéro de vol ou de train, informations utiles au transport (bagages, siège enfant, mobilité réduite si vous le signalez).</p>
        <h2>Finalités et bases légales</h2>
        <ul>
          <li>Traitement des réservations et exécution de la course (exécution du contrat).</li>
          <li>Facturation et comptabilité (obligation légale, conservation 10 ans).</li>
          <li>Réponse aux demandes de contact (intérêt légitime).</li>
        </ul>
        <h2>Destinataires</h2>
        <p>Les données sont réservées à {c.tradeName}. Sous-traitants techniques : hébergement (Vercel), base de données (Neon), paiement en ligne (Stripe) le cas échéant. Aucune donnée n&apos;est vendue ni utilisée à des fins publicitaires.</p>
        <h2>Durée de conservation</h2>
        <p>Données de réservation : 3 ans après la dernière course. Pièces comptables : 10 ans. Messages de contact : 1 an.</p>
        <h2>Vos droits</h2>
        <p>Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition et de portabilité. Écrivez à {c.email}. Vous pouvez introduire une réclamation auprès de la CNIL (cnil.fr).</p>
        <h2>Cookies</h2>
        <p>Ce site n&apos;utilise pas de cookies publicitaires ni de traceurs tiers. Seul un cookie technique sécurisé est utilisé pour l&apos;espace d&apos;administration.</p>
      </Prose>
    </>
  );
}
