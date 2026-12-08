"use client";

import { useEffect, useRef, useState } from "react";
import { money, planPrice, useCart, type Plan } from "@/app/lib/cart";
import type { Product } from "@/app/lib/products";
import { Stars } from "@/app/components/Stars";

export function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  if (!product) return null;
  return <ModalBody key={product.id} product={product} onClose={onClose} />;
}

function ModalBody({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [plan, setPlan] = useState<Plan>("once");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const unit = planPrice(product, plan);
  const total = unit * qty;

  const stats: [string, string][] = [
    ["Caffeine", product.caffeine],
    ["Sugar", product.sugar],
    ["Pack", product.pack.split("·")[0].trim()],
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
    >
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="modal-scrim drawer-scrim absolute inset-0"
      />
      <div className="modal-panel relative grid max-h-[94vh] w-full max-w-3xl overflow-y-auto bg-[#f4f1ea] shadow-2xl sm:grid-cols-2">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-[#1a1410]/20 bg-[#f4f1ea]/90 backdrop-blur-sm transition-colors hover:bg-[#1a1410] hover:text-[#f4f1ea]"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden
          >
            <path d="M1 1l12 12M13 1L1 13" />
          </svg>
        </button>

        <div className="relative flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#f7f4ec_0%,#e9e4d8_62%,#ddd6c6_100%)] px-8 py-10 sm:py-14">
          <div
            className="absolute inset-8 rounded-full blur-3xl"
            style={{ background: `${product.accent}40` }}
            aria-hidden
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={`${product.name} cold brew can`}
            className="floaty relative max-h-[320px] w-auto object-contain drop-shadow-[0_28px_28px_rgba(20,16,13,0.3)] sm:max-h-[440px]"
          />
          <span className="absolute left-4 top-4 bg-[#f4f1ea]/90 px-2.5 py-1 font-body text-[10px] uppercase tracking-[0.14em] backdrop-blur-sm">
            {product.pack}
          </span>
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="eyebrow text-[#6f675c]">Volt cold brew</p>
          <h3 className="display-lg mt-2 text-4xl">{product.name}</h3>

          <div className="mt-3 flex items-center gap-2 font-body text-[13px] text-[#6f675c]">
            <Stars rating={product.rating} size={15} />
            <span className="text-[#1a1410]">{product.rating.toFixed(1)}</span>
            <span>· {product.reviewCount.toLocaleString()} reviews</span>
          </div>

          <p className="mt-4 font-body text-[15px] leading-relaxed text-[#1a1410]/75">
            {product.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {product.notes.map((n) => (
              <li
                key={n}
                className="border border-[#1a1410]/15 px-2 py-0.5 font-body text-[10px] uppercase tracking-[0.1em] text-[#1a1410]/70"
              >
                {n}
              </li>
            ))}
          </ul>

          <dl className="mt-6 grid grid-cols-3 divide-x divide-[#1a1410]/10 border border-[#1a1410]/12">
            {stats.map(([k, v]) => (
              <div key={k} className="px-3 py-3 text-center">
                <dt className="font-display text-base tracking-wide">{v}</dt>
                <dd className="mt-0.5 font-body text-[10px] uppercase tracking-[0.16em] text-[#6f675c]">
                  {k}
                </dd>
              </div>
            ))}
          </dl>

          <div
            className="mt-6 grid grid-cols-2 gap-px border border-[#1a1410]/15 bg-[#1a1410]/15"
            role="radiogroup"
            aria-label="Purchase type"
          >
            <button
              type="button"
              role="radio"
              aria-checked={plan === "once"}
              onClick={() => setPlan("once")}
              className={`px-4 py-3.5 text-left transition-colors ${
                plan === "once"
                  ? "bg-[#1a1410] text-[#f4f1ea]"
                  : "bg-[#f4f1ea] hover:bg-[#ece8de]"
              }`}
            >
              <span className="block font-display text-[12px] uppercase tracking-[0.12em]">
                One-time
              </span>
              <span
                className={`mt-0.5 block font-body text-[13px] ${
                  plan === "once" ? "text-[#f4f1ea]/70" : "text-[#6f675c]"
                }`}
              >
                {money(product.price)} / case
              </span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={plan === "sub"}
              onClick={() => setPlan("sub")}
              className={`px-4 py-3.5 text-left transition-colors ${
                plan === "sub"
                  ? "bg-[#1a1410] text-[#f4f1ea]"
                  : "bg-[#f4f1ea] hover:bg-[#ece8de]"
              }`}
            >
              <span className="block font-display text-[12px] uppercase tracking-[0.12em]">
                Subscribe <span className="text-[#8fb800]">−15%</span>
              </span>
              <span
                className={`mt-0.5 block font-body text-[13px] ${
                  plan === "sub" ? "text-[#f4f1ea]/70" : "text-[#6f675c]"
                }`}
              >
                {money(planPrice(product, "sub"))} / case · cancel anytime
              </span>
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center border border-[#1a1410]/20">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-12 w-10 items-center justify-center text-lg hover:bg-[#1a1410]/5"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-8 text-center font-body text-base" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(9, q + 1))}
                className="flex h-12 w-10 items-center justify-center text-lg hover:bg-[#1a1410]/5"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="btn-dark flex-1 !py-3.5"
              onClick={() => {
                add(product.id, qty, plan);
                onClose();
              }}
            >
              Add to cart — {money(total)}
            </button>
          </div>

          <p className="mt-4 font-body text-[11px] uppercase tracking-[0.14em] text-[#6f675c]">
            Free shipping over $80 · Ships in 1–2 business days
          </p>
        </div>
      </div>
    </div>
  );
}
