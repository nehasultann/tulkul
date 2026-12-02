"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

const navLinks = [
  { href: "/products", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();

  const [bump, setBump] = useState(false);
  const firstRun = useRef(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    setBump(true);
    const t = setTimeout(() => setBump(false), 500);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-cream/90 backdrop-blur transition-all duration-300 ${
        scrolled ? "border-tan-dark/60 shadow-[0_2px_16px_rgba(47,32,19,0.08)]" : "border-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo-badge-transparent.png"
            alt="Tul Kul"
            width={44}
            height={44}
            className="h-9 w-9 object-contain transition-transform duration-500 group-hover:rotate-[18deg] sm:h-10 sm:w-10"
            priority
          />
          <span className="font-serif text-xl tracking-wide text-ink sm:text-2xl">
            TUL KUL
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-active={pathname.startsWith(link.href)}
              className={`nav-link py-3 text-sm uppercase tracking-wider transition-colors hover:text-rust ${
                pathname.startsWith(link.href) ? "text-rust" : "text-walnut"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full border border-tan-dark px-3 py-1.5 text-sm text-walnut transition-colors hover:border-rust hover:text-rust"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className={bump ? "animate-bump" : ""}
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span
                className={`absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-rust px-1 text-xs font-medium text-cream transition-transform ${
                  bump ? "animate-bump" : ""
                }`}
              >
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-tan-dark text-walnut md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path
                d="M18 6 6 18M6 6l12 12"
                className={`origin-center transition-all duration-300 ${open ? "opacity-100" : "opacity-0"}`}
              />
              <g className={`origin-center transition-all duration-300 ${open ? "opacity-0" : "opacity-100"}`}>
                <path d="M3 6h18M3 12h18M3 18h18" />
              </g>
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`grid overflow-hidden border-t bg-cream transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "grid-rows-[1fr] border-tan opacity-100" : "grid-rows-[0fr] border-transparent opacity-0"
        }`}
      >
        <div className="min-h-0">
          <nav className="flex flex-col px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-tan/60 py-3 text-sm uppercase tracking-wider text-walnut last:border-none"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-1 py-2">
              <span className="text-xs uppercase tracking-widest text-walnut-light">
                Shop by category
              </span>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/products/${c.slug}`}
                  onClick={() => setOpen(false)}
                  className="py-1.5 text-sm text-ink"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
