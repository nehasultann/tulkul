"use client";

import { useRef } from "react";

/** Horizontal scroll-snap row with previous / next arrow buttons. */
export default function ScrollRow({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-cream text-ink shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-rust hover:text-rust";

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} aria-label={`Previous ${label}`} className={arrow}>
          ←
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={`Next ${label}`} className={arrow}>
          →
        </button>
      </div>
      <div
        ref={ref}
        className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-14 pt-2 [scrollbar-width:none] sm:-mx-4 sm:px-4 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </div>
  );
}
