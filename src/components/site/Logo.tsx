/**
 * Logotype provisoire aux couleurs du logo Seven Taxi (or sur noir).
 * Pour utiliser le vrai logo : déposer public/images/logo.png (fond transparent)
 * et remplacer le SVG par <Image src="/images/logo.png" … />.
 */
export function Logo({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <defs>
          <linearGradient id="lg-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ead39a" />
            <stop offset=".55" stopColor="#c49a45" />
            <stop offset="1" stopColor="#8a6a2a" />
          </linearGradient>
        </defs>
        {/* « 7 » dont la jambe dessine la tour Eiffel */}
        <path d="M5 8h22l-3 4H9z" fill="url(#lg-gold)" />
        <path d="M24 9 13 34h3.2l3-7h5.6l2.4 7H30L24 13.5" fill="none" stroke="url(#lg-gold)" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M19.8 24h5.4M24.5 3v6" stroke="url(#lg-gold)" strokeWidth="1.6" />
        <path d="M10 34h22" stroke="url(#lg-gold)" strokeWidth="1.2" />
      </svg>
      <span className="leading-none">
        <span className="block text-[15px] font-bold uppercase tracking-[0.14em] text-gold-400">Seven Taxi</span>
        {!compact && (
          <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.32em] text-ink-300">Your Paris Ride</span>
        )}
      </span>
    </span>
  );
}
