import Image from "next/image";

/**
 * Logo officiel Seven Taxi (or sur fond transparent).
 * - variant "row"  : emblème + nom (en-têtes)
 * - variant "full" : logo complet avec « Your Paris Ride » (pied de page)
 * - compact        : emblème seul
 */
export function Logo({ className = "", compact = false, variant = "row" }: { className?: string; compact?: boolean; variant?: "row" | "full" }) {
  if (variant === "full") {
    return <Image src="/images/logo.png" alt="Seven Taxi – Your Paris Ride" width={818} height={664} className={`h-auto w-40 ${className}`} />;
  }
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Image src="/images/logo-embleme.png" alt="" width={627} height={443} priority className="h-10 w-auto shrink-0" />
      {!compact && (
        <span className="leading-none">
          <span className="block text-[17px] font-bold uppercase tracking-[0.06em] text-gold-400">Seven Taxi</span>
          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-600">Your Paris Ride</span>
        </span>
      )}
    </span>
  );
}
