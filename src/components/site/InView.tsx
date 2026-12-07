"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Ajoute .is-visible aux éléments .in-view quand ils entrent à l'écran. */
export function InViewObserver() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".in-view:not(.is-visible)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
