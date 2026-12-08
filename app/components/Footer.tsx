"use client";

import { useState } from "react";

const columns = [
  {
    title: "Shop",
    links: ["Original Black", "Toasted Vanilla", "Smooth Mocha", "The Full Set"],
    href: "#shop",
  },
  {
    title: "Company",
    links: ["Our story", "Ingredients", "Sustainability", "Careers"],
    href: "#ingredients",
  },
  {
    title: "Support",
    links: ["Delivery & returns", "FAQ", "Contact", "Wholesale"],
    href: "#faq",
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done">("idle");

  return (
    <footer className="grain relative overflow-hidden bg-[#1a1410] text-[#f4f1ea]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-12 py-16 md:grid-cols-[1.2fr_2fr] md:py-20">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center bg-[#d9ff3f] text-[#1a1410]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M13.2 2 4 13.6h6.2L9.4 22l9.4-12.1h-6.4L13.2 2Z" fill="currentColor" />
                </svg>
              </span>
              <span className="font-display text-[22px] uppercase tracking-[0.16em]">
                Volt
              </span>
            </div>
            <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-[#f4f1ea]/65">
              Charged cold brew for builders, makers, and early risers.
              Slow-steeped, low sugar, built for steady focus.
            </p>

            <form
              className="mt-8 max-w-sm"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setStatus("done");
              }}
            >
              <label
                htmlFor="footer-email"
                className="eyebrow mb-2 block text-[#f4f1ea]/60"
              >
                Get 10% off your first order
              </label>
              {status === "done" ? (
                <p className="border border-[#d9ff3f] px-4 py-3 font-body text-sm text-[#d9ff3f]">
                  You&apos;re in. Check your inbox for the code.
                </p>
              ) : (
                <div className="flex border border-[#f4f1ea]/25 focus-within:border-[#d9ff3f]">
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="min-w-0 flex-1 bg-transparent px-4 py-3 font-body text-sm text-[#f4f1ea] placeholder:text-[#f4f1ea]/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-[#d9ff3f] px-5 font-display text-[11px] uppercase tracking-[0.16em] text-[#14100d] transition-colors hover:bg-[#c4ec22]"
                  >
                    Submit
                  </button>
                </div>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow mb-4 text-[#f4f1ea]/50">{col.title}</h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href={col.href}
                        className="font-body text-sm text-[#f4f1ea]/80 transition-colors hover:text-[#d9ff3f]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline-light flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="font-body text-[11px] uppercase tracking-[0.18em] text-[#f4f1ea]/45">
            © {new Date().getFullYear()} Volt Cold Brew. All rights reserved.
          </p>
          <div className="flex items-center gap-5 font-body text-[11px] uppercase tracking-[0.18em] text-[#f4f1ea]/45">
            <a href="#top" className="hover:text-[#d9ff3f]">Instagram</a>
            <a href="#top" className="hover:text-[#d9ff3f]">TikTok</a>
            <a href="#top" className="hover:text-[#d9ff3f]">LinkedIn</a>
            <a href="#top" className="text-[#d9ff3f]">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
