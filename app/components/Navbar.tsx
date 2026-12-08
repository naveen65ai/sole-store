"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/app/lib/cart";
import { useScrolled } from "@/app/lib/hooks";

const links = [
  { label: "Shop", href: "#shop" },
  { label: "Quiz", href: "#quiz" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const { count, openCart } = useCart();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#f4f1ea]/90 backdrop-blur-md border-b border-[#1a1410]/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="VOLT home"
        >
          <span className="flex h-8 w-8 items-center justify-center bg-[#1a1410] text-[#d9ff3f] transition-transform duration-300 group-hover:-rotate-12">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M13.2 2 4 13.6h6.2L9.4 22l9.4-12.1h-6.4L13.2 2Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="font-display text-[22px] tracking-[0.16em] uppercase">
            Volt
          </span>
          <span className="hidden font-body text-[11px] uppercase tracking-[0.22em] text-[#6f675c] xl:block">
            Cold Brew
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-[12px] uppercase tracking-[0.18em] text-[#1a1410]/80 transition-colors hover:text-[#1a1410]"
            >
              {l.label}
            </a>
          ))}
          <a href="#shop" className="btn-lime !px-5 !py-2.5 !text-[11px]">
            Shop the cans
          </a>
          <button
            type="button"
            onClick={openCart}
            className="relative flex items-center gap-2 font-display text-[12px] uppercase tracking-[0.18em]"
            aria-label={`Open cart, ${count} items`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M6 7h12l1 13H5L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            Cart
            <span className="flex h-5 min-w-5 items-center justify-center bg-[#1a1410] px-1 font-display text-[10px] text-[#f4f1ea]">
              {count}
            </span>
          </button>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={openCart}
            className="relative flex h-10 w-10 items-center justify-center"
            aria-label={`Open cart, ${count} items`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M6 7h12l1 13H5L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center bg-[#1a1410] px-1 font-display text-[9px] text-[#f4f1ea]">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px]"
            aria-label="Toggle menu"
          >
            <span
              className={`h-[1.5px] w-6 bg-[#1a1410] transition-transform duration-300 ${
                menuOpen ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-[#1a1410] transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-[#1a1410] transition-transform duration-300 ${
                menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-b border-[#1a1410]/10 bg-[#f4f1ea] transition-[max-height] duration-500 md:hidden ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col px-5 pb-6 pt-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#1a1410]/10 py-3.5 font-display text-sm uppercase tracking-[0.18em]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#shop"
            onClick={() => setMenuOpen(false)}
            className="btn-lime mt-4"
          >
            Shop the cans
          </a>
        </nav>
      </div>
    </header>
  );
}
