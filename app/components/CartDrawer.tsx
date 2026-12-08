"use client";

import { useEffect, useRef, useState } from "react";
import { money, useCart } from "@/app/lib/cart";

const FREE_SHIPPING = 80;

export function CartDrawer() {
  const { lines, count, subtotal, isOpen, closeCart, remove, setQty, clear } =
    useCart();
  const [placed, setPlaced] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setPlaced(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label="Close cart"
        onClick={closeCart}
        className={`drawer-scrim absolute inset-0 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        tabIndex={-1}
        className={`drawer-panel absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-[#f4f1ea] shadow-2xl outline-none ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#1a1410]/10 px-6 py-5">
          <h2 className="font-display text-lg uppercase tracking-[0.18em]">
            Your cart{" "}
            <span className="ml-1 font-body text-xs normal-case tracking-normal text-[#6f675c]">
              ({count})
            </span>
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center border border-[#1a1410]/20 transition-colors hover:bg-[#1a1410] hover:text-[#f4f1ea]"
            aria-label="Close cart"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </div>

        {placed ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d9ff3f]">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#14100d" strokeWidth="2" aria-hidden>
                <path d="M4 12.5 9.5 18 20 6.5" />
              </svg>
            </span>
            <h3 className="display-lg text-3xl">You&apos;re charged up.</h3>
            <p className="font-body text-sm leading-relaxed text-[#6f675c]">
              Order confirmed. This is a front-end demo — no payment was taken.
            </p>
            <button
              type="button"
              onClick={closeCart}
              className="btn-dark mt-2"
            >
              Keep browsing
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="font-display text-5xl text-[#1a1410]/10">0%</span>
            <h3 className="display-lg text-2xl">Your tank is empty.</h3>
            <p className="font-body text-sm leading-relaxed text-[#6f675c]">
              Load up on cold brew. Your afternoon will thank you.
            </p>
            <button type="button" onClick={closeCart} className="btn-lime mt-2">
              Shop the cans
            </button>
          </div>
        ) : (
          <>
            <div className="border-b border-[#1a1410]/10 px-6 py-4">
              <p className="mb-2 font-body text-[12px] text-[#6f675c]">
                {remaining > 0 ? (
                  <>
                    You&apos;re <strong className="text-[#1a1410]">{money(remaining)}</strong>{" "}
                    away from free shipping
                  </>
                ) : (
                  <>Free shipping unlocked ⚡</>
                )}
              </p>
              <div className="h-1 w-full bg-[#1a1410]/10">
                <div
                  className="h-full bg-[#1a1410] transition-[width] duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 overflow-y-auto px-6">
              {lines.map((line) => (
                <li
                  key={line.product.id}
                  className="flex gap-4 border-b border-[#1a1410]/10 py-5"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#e9e4d8]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={line.product.image}
                      alt={line.product.name}
                      className="h-full w-full object-contain p-1.5"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm uppercase tracking-[0.12em]">
                          {line.product.name}
                        </h4>
                        <p className="mt-0.5 font-body text-[11px] text-[#6f675c]">
                          {line.product.pack}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.product.id)}
                        className="font-body text-[11px] uppercase tracking-wider text-[#6f675c] underline underline-offset-2 hover:text-[#1a1410]"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-[#1a1410]/20">
                        <button
                          type="button"
                          onClick={() =>
                            setQty(line.product.id, line.qty - 1)
                          }
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#1a1410]/5"
                          aria-label={`Decrease ${line.product.name}`}
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-body text-sm">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setQty(line.product.id, line.qty + 1)
                          }
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#1a1410]/5"
                          aria-label={`Increase ${line.product.name}`}
                        >
                          +
                        </button>
                      </div>
                      <span className="font-display text-sm tracking-wide">
                        {money(line.product.price * line.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#1a1410]/10 bg-[#ece8de] px-6 py-5">
              <div className="mb-1 flex items-center justify-between font-body text-sm text-[#6f675c]">
                <span>Shipping</span>
                <span>{remaining > 0 ? "Calculated at checkout" : "Free"}</span>
              </div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-display text-sm uppercase tracking-[0.14em]">
                  Subtotal
                </span>
                <span className="font-display text-xl tracking-wide">
                  {money(subtotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPlaced(true)}
                className="btn-dark w-full"
              >
                Checkout — {money(subtotal)}
              </button>
              <button
                type="button"
                onClick={() => {
                  clear();
                  closeCart();
                }}
                className="mt-3 w-full text-center font-body text-[11px] uppercase tracking-widest text-[#6f675c] hover:text-[#1a1410]"
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
