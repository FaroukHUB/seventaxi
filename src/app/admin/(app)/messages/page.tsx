import { db } from "@/lib/db";
import { toggleMessageRead } from "@/app/admin/actions";
import { fDateTime } from "@/lib/format";
import { Empty, PageTitle } from "@/components/admin/ui";

export const metadata = { title: "Messages" };

export default async function Messages() {
  const rows = await db.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return (
    <>
      <PageTitle title="Messages" sub="Formulaire de contact et demandes de partenariat." />
      <div className="space-y-3">
        {rows.length === 0 && <div className="card"><Empty>Aucun message.</Empty></div>}
        {rows.map((m) => (
          <article key={m.id} className={`card p-5 ${m.read ? "opacity-60" : "border-l-2 !border-l-gold-500"}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium text-white">
                  {m.name}{m.company ? ` · ${m.company}` : ""}
                  {m.kind === "PARTENAIRE" && <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider text-gold-400">Partenaire</span>}
                </p>
                <p className="text-xs text-ink-400">{fDateTime(m.createdAt)} · {m.email}{m.phone ? ` · ${m.phone}` : ""}</p>
              </div>
              <div className="flex gap-2">
                <a href={`mailto:${m.email}`} className="btn-sm">Répondre</a>
                {m.phone && <a href={`tel:${m.phone}`} className="btn-sm">Appeler</a>}
                <form action={toggleMessageRead.bind(null, m.id, !m.read)}><button className="btn-sm">{m.read ? "Non lu" : "Lu"}</button></form>
              </div>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-ink-300">{m.message}</p>
          </article>
        ))}
      </div>
    </>
  );
}
