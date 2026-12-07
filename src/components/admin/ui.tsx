import Link from "next/link";
import { PAY_STATUS, STATUS } from "@/lib/format";

export function PageTitle({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-4xl text-white">{title}</h1>
        {sub && <p className="mt-1 text-sm text-ink-400">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const s = STATUS[status] ?? { label: status, cls: "" };
  return <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${s.cls}`}>{s.label}</span>;
}

export function PayBadge({ status }: { status: string }) {
  const s = PAY_STATUS[status] ?? { label: status, cls: "" };
  return <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${s.cls}`}>{s.label}</span>;
}

export function Kpi({ label, value, delta, hint, href }: { label: string; value: string; delta?: number | null; hint?: string; href?: string }) {
  const body = (
    <>
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-400">{label}</p>
      <p className="mt-3 font-display text-[2.1rem] leading-none text-white">{value}</p>
      <p className="mt-2 flex items-center gap-2 text-xs text-ink-400">
        {delta != null && Number.isFinite(delta) && (
          <span className={delta >= 0 ? "text-emerald-300" : "text-rose-300"}>
            {delta >= 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(0)} %
          </span>
        )}
        {hint}
      </p>
    </>
  );
  return href ? (
    <Link href={href} className="card block p-5 transition-colors hover:border-gold-700">{body}</Link>
  ) : (
    <div className="card p-5">{body}</div>
  );
}

export function Section({ title, action, children, className = "" }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-300">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="px-5 py-10 text-center text-sm text-ink-400">{children}</p>;
}
