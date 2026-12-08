import { createBookingManual } from "@/app/admin/actions";
import { parisParts, SOURCES } from "@/lib/format";
import { PageTitle } from "@/components/admin/ui";

export const metadata = { title: "Nouvelle course" };

export default function NewBooking() {
  const now = parisParts(new Date());
  return (
    <>
      <PageTitle title="Nouvelle course" sub="Saisie rapide d'une course reçue par téléphone, WhatsApp ou à la volée." />
      <form action={createBookingManual} className="card grid max-w-3xl gap-4 p-5 sm:grid-cols-2 sm:p-8">
        <div><label className="label">Nom du client *</label><input name="name" required className="field-sm" /></div>
        <div><label className="label">Téléphone</label><input name="phone" type="tel" className="field-sm" /></div>
        <div><label className="label">E-mail</label><input name="email" type="email" className="field-sm" /></div>
        <div><label className="label">Hôtel / société</label><input name="hotelName" className="field-sm" /></div>
        <div><label className="label">Départ *</label><input name="pickup" required className="field-sm" /></div>
        <div><label className="label">Arrivée *</label><input name="dropoff" required className="field-sm" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="label">Date *</label><input type="date" name="date" required defaultValue={now.ymd} className="field-sm" /></div>
          <div><label className="label">Heure *</label><input type="time" name="time" required defaultValue={now.hm} className="field-sm" /></div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div><label className="label">Pax</label><input type="number" name="passengers" min={1} max={7} defaultValue={1} className="field-sm" /></div>
          <div><label className="label">Bagages</label><input type="number" name="luggage" min={0} defaultValue={0} className="field-sm" /></div>
          <div><label className="label">Prix €</label><input name="price" inputMode="decimal" placeholder="auto" className="field-sm" /></div>
        </div>
        <div><label className="label">Vol / train</label><input name="flightNumber" className="field-sm" /></div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Origine</label>
            <select name="source" defaultValue="TELEPHONE" className="field-sm">
              {Object.entries(SOURCES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Paiement</label>
            <select name="paymentMode" className="field-sm"><option value="A_BORD">À bord</option><option value="EN_LIGNE">En ligne</option></select>
          </div>
        </div>
        <div className="sm:col-span-2"><label className="label">Notes internes</label><textarea name="internalNotes" rows={2} className="field-sm" /></div>
        <div className="sm:col-span-2 flex justify-end"><button className="btn-call">Créer la course</button></div>
      </form>
    </>
  );
}
