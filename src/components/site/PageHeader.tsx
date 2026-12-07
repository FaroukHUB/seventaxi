export function PageHeader({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <section className="theme-dark relative overflow-hidden border-b border-gold-700/40 pb-14 pt-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="reveal kicker">{kicker}</p>
        <h1 className="reveal mt-5 max-w-4xl font-display text-[2.7rem] leading-[1.02] text-white sm:text-7xl" style={{ ["--rd" as string]: ".1s" }}>{title}</h1>
        {text && <p className="reveal mt-6 max-w-2xl text-[15px] leading-relaxed text-ink-300" style={{ ["--rd" as string]: ".2s" }}>{text}</p>}
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 text-[15px] leading-relaxed text-ink-300 sm:px-8 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-white [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
      {children}
    </div>
  );
}
