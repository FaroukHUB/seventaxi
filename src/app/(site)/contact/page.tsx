import type { Metadata } from "next";
import { PageHeader } from "@/components/site/PageHeader";
import { BookingForm } from "@/components/site/BookingForm";
import { ContactForm } from "@/components/site/ContactForm";
import { getSettings } from "@/lib/settings";
import { SITE, whatsappLink } from "@/lib/site";
import { IconBuilding, IconMail, IconPhone, IconWhatsApp } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact & réservation hôtels – Taxi van Bezons, La Défense, Paris",
  description: "Contactez Seven Taxi : 07 64 32 64 32, WhatsApp, formulaire. Espace dédié aux réceptionnistes d'hôtels et entreprises pour réserver en priorité un taxi 7 places.",
  alternates: { canonical: "/contact" },
};
export const dynamic = "force-dynamic";

export default async function Contact() {
  const s = await getSettings();
  return (
    <>
      <PageHeader kicker="Contact" title="Une question, un devis, une réservation ?" text="Le plus rapide : appelez-nous ou écrivez sur WhatsApp. Nous répondons jour et nuit." />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-3">
        <a href={SITE.phoneHref} className="in-view card group flex items-center gap-4 rounded-3xl p-6 hover:border-gold-500/40">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-400/10 text-gold-400 ring-1 ring-gold-400/30"><IconPhone size={24} /></span>
          <span><span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-400">Appel 24/7</span><span className="font-display text-3xl text-white">{SITE.phoneDisplay}</span></span>
        </a>
        <a href={whatsappLink("Bonjour Seven Taxi,")} target="_blank" rel="noopener" className="in-view card flex items-center gap-4 rounded-3xl p-6 hover:border-[#25D366]/40">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-400/10 text-gold-400 ring-1 ring-gold-400/30"><IconWhatsApp size={26} /></span>
          <span><span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-400">WhatsApp Business</span><span className="font-display text-3xl text-white">Écrire</span></span>
        </a>
        <a href={`mailto:${s.company.email}`} className="in-view card flex items-center gap-4 rounded-3xl p-6 hover:border-gold-400/40">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-400/10 text-gold-400 ring-1 ring-gold-400/30"><IconMail size={24} /></span>
          <span className="min-w-0"><span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-400">E-mail</span><span className="block truncate font-display text-xl text-white sm:text-2xl">{s.company.email}</span></span>
        </a>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-3xl text-white">Formulaire rapide</h2>
            <p className="mt-2 text-sm text-ink-400">Devis longue distance, mise à disposition, question… Réponse rapide.</p>
            <div className="mt-6"><ContactForm kind="CONTACT" /></div>
          </div>
          <div id="hotels" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-gold-400/10 text-gold-400 ring-1 ring-gold-400/30"><IconBuilding /></span>
              <div>
                <h2 className="font-display text-3xl text-white">Espace hôtels & entreprises</h2>
                <p className="text-sm text-ink-400">Réceptionnistes, assistants : réservez en priorité pour vos clients.</p>
              </div>
            </div>
            <ul className="mt-5 grid gap-2 text-sm text-ink-300 sm:grid-cols-2">
              <li>Traitement prioritaire de vos demandes</li>
              <li>Facture au nom de l&apos;établissement ou du client</li>
              <li>Facturation mensuelle possible</li>
              <li>Accueil pancarte au nom de votre client</li>
            </ul>
            <div className="mt-6"><BookingForm hotel tariffs={s.tariffs} pmrEnabled={s.features.pmrEnabled} onlinePayment={s.features.onlinePaymentEnabled} /></div>
            <div className="mt-6"><ContactForm kind="PARTENAIRE" title="Devenir partenaire" subtitle="Hôtel, agence, entreprise : ouvrez un compte pour la facturation mensuelle." /></div>
          </div>
        </div>
      </section>
    </>
  );
}
