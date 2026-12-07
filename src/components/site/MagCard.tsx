import Image from "next/image";
import Link from "next/link";
import type { MagArticle } from "@/lib/mag";

export function MagCard({ a }: { a: MagArticle }) {
  return (
    <Link href={`/mag/${a.slug}`} className="group flex flex-col overflow-hidden rounded-2xl bg-paper shadow-[0_1px_0_rgba(0,0,0,.04),0_12px_40px_-24px_rgba(60,40,10,.35)] transition-transform hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={a.image} alt={a.imageAlt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-ink-950/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#ead39a]">{a.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-snug text-white">{a.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-400">{a.description}</p>
        <span className="mt-auto pt-5 text-xs font-semibold text-gold-600">{a.readingMinutes} min de lecture</span>
      </div>
    </Link>
  );
}
