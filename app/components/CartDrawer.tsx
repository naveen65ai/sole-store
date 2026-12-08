"use client";

import { useEffect, useRef, useState } from "react";
import { money, planPrice, useCart } from "@/app/lib/cart";

const FREE_SHIPPING = 80;
const PROMO_CODE = "VOLT10";

export function CartDrawer() {
  const { lines, count, subtotal, isOpen, closeCart, remove, setQty, clear } =
    useCart();
  const [placed, setPlaced] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setPlaced(false);
      setPromoApplied(false);
      setPromoInput("");
      setPromoError("");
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

  useEffect(() => {
    if (lines.length === 0) {
      setPromoApplied(false);
      setPromoInput("");
      setPromoError("");
    }
  }, [lines.length]);

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);
  const discount = promoApplied ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const total = subtotal - discount;

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError(`That code doesn't look right. Try ${PROMO_CODE}.`);
    }
  };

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
            <a
              href="#shop"
              onClick={closeCart}
              className="btn-lime mt-2"
            >
              Shop best seller
            </a>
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
                  <span className="inline-flex items-center gap-1.5 text-[#1a1410]">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M13.2 2 4 13.6h6.2L9.4 22l9.4-12.1h-6.4L13.2 2Z" />
                    </svg>
                    Free shipping unlocked
                  </span>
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
                  key={`${line.product.id}-${line.plan}`}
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
                        {line.plan === "sub" && (
                          <span className="mt-1 inline-block bg-[#d9ff3f] px-1.5 py-0.5 font-body text-[9px] uppercase tracking-[0.12em] text-[#14100d]">
                            Subscription −15%
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.product.id, line.plan)}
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
                            setQty(line.product.id, line.qty - 1, line.plan)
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
                            setQty(line.product.id, line.qty + 1, line.plan)
                          }
                          className="flex h-8 w-8 items-center justify-center hover:bg-[#1a1410]/5"
                          aria-label={`Increase ${line.product.name}`}
                        >
                          +
                        </button>
                      </div>
                      <span className="font-display text-sm tracking-wide">
                        {money(planPrice(line.product, line.plan) * line.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#1a1410]/10 bg-[#ece8de] px-6 py-5">
              {promoApplied ? (
                <div className="mb-4 flex items-center justify-between border border-[#1a1410]/20 bg-[#f4f1ea] px-3.5 py-2.5">
                  <span className="font-body text-[13px] text-[#1a1410]">
                    <strong className="font-display text-[12px] uppercase tracking-[0.12em]">
                      {PROMO_CODE}
                    </strong>{" "}
                    — 10% off applied
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoApplied(false);
                      setPromoInput("");
                      setPromoError("");
                    }}
                    className="font-body text-[11px] uppercase tracking-wider text-[#6f675c] underline underline-offset-2 hover:text-[#1a1410]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form
                  className="mb-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    applyPromo();
                  }}
                >
                  <div className="flex border border-[#1a1410]/20 bg-[#f4f1ea] focus-within:border-[#1a1410]">
                    <input
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoError("");
                      }}
                      placeholder="Promo code (try VOLT10)"
                      aria-label="Promo code"
                      aria-invalid={Boolean(promoError)}
                      className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 font-body text-sm text-[#1a1410] placeholder:text-[#6f675c]/70 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 px-4 font-display text-[11px] uppercase tracking-[0.14em] transition-colors hover:bg-[#d9ff3f]"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p role="alert" className="mt-2 font-body text-[12px] text-[#9a2a1b]">
                      {promoError}
                    </p>
                  )}
                </form>
              )}

              <dl className="space-y-1.5 font-body text-sm text-[#6f675c]">
                <div className="flex items-center justify-between">
                  <dt>Subtotal</dt>
                  <dd>{money(subtotal)}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex items-center justify-between text-[#5a7300]">
                    <dt>Discount ({PROMO_CODE})</dt>
                    <dd>−{money(discount)}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <dt>Shipping</dt>
                  <dd>{remaining > 0 ? "Calculated at checkout" : "Free"}</dd>
                </div>
              </dl>
              <div className="mb-4 mt-3 flex items-center justify-between border-t border-[#1a1410]/15 pt-3">
                <span className="font-display text-sm uppercase tracking-[0.14em]">
                  Total
                </span>
                <span className="font-display text-xl tracking-wide">
                  {money(total)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPlaced(true)}
                className="btn-dark w-full"
              >
                Checkout — {money(total)}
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
