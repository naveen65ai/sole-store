"use client";

import { useState } from "react";
import { CartProvider, money, useCart } from "@/app/lib/cart";
import { products, type Product } from "@/app/lib/products";
import { Navbar } from "@/app/components/Navbar";
import { CartDrawer } from "@/app/components/CartDrawer";
import { ProductModal } from "@/app/components/ProductModal";
import { Stars } from "@/app/components/Stars";
import { Footer } from "@/app/components/Footer";
import { useReveal, useScrolled } from "@/app/lib/hooks";

export default function Home() {
  return (
    <CartProvider>
      <Chrome />
    </CartProvider>
  );
}

function Chrome() {
  useReveal();
  const [selected, setSelected] = useState<Product | null>(null);
  const viewProduct = (p: Product) => setSelected(p);
  return (
    <>
      <a
        href="#shop"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#d9ff3f] focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:uppercase"
      >
        Skip to shop
      </a>
      <Navbar />
      <main id="top">
        <Hero onView={viewProduct} />
        <Marquee />
        <Products onView={viewProduct} />
        <Quiz onView={viewProduct} />
        <Ingredients />
        <Reviews />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <CartDrawer />
      <ProductModal product={selected} onClose={() => setSelected(null)} />
      <StickyMobileCta />
    </>
  );
}

function Hero({ onView }: { onView: (p: Product) => void }) {
  const { add } = useCart();
  return (
    <section className="relative overflow-hidden pt-[72px]">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/hero-bg.webp"
          alt=""
          className="h-full w-full object-cover"
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f4f1ea] via-[#f4f1ea]/82 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f4f1ea] via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.15fr_0.85fr] md:px-10 md:pb-24 md:pt-16">
        <div>
          <p className="eyebrow reveal mb-5 flex items-center gap-3 text-[#1a1410]/70">
            <span className="inline-block h-1.5 w-1.5 bg-[#1a1410]" />
            Charged cold brew · Est. 2024
          </p>
          <h1 className="display-xl reveal text-[clamp(52px,9vw,124px)]">
            Get charged.
            <br />
            <span className="relative inline-block">
              Stay sharp.
              <svg
                className="absolute -bottom-2 left-0 w-full text-[#1a1410]/15"
                viewBox="0 0 300 14"
                fill="none"
                aria-hidden
              >
                <path d="M2 10c60-8 120-8 296-2" stroke="currentColor" strokeWidth="4" />
              </svg>
            </span>
          </h1>

          <p className="body-lg reveal mt-7 max-w-md text-[#1a1410]/75">
            18-hour Colombian cold brew paired with focus-friendly nootropics
            and adaptogens. Crisp coffee character, clean energy, zero crash.
          </p>

          <div className="reveal mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => add("variety-pack")} className="btn-dark">
              Shop the full set — $47.99
            </button>
            <a href="#ingredients" className="btn-ghost">
              What&apos;s inside
            </a>
          </div>

          <div className="reveal mt-6 flex items-center gap-2.5 font-body text-[13px] text-[#1a1410]/70">
            <Stars rating={4.9} size={15} />
            <span>
              <strong className="font-display tracking-wide text-[#1a1410]">4.9</strong>{" "}
              from 2,400+ verified cups
            </span>
          </div>

          <dl className="reveal mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-[#1a1410]/15 pt-6">
            {[
              ["200mg", "Caffeine per can"],
              ["0g", "Added sugar"],
              ["3", "Adaptogen stack"],
            ].map(([v, k]) => (
              <div key={k}>
                <dt className="display-lg text-3xl md:text-4xl">{v}</dt>
                <dd className="mt-1 font-body text-[12px] uppercase tracking-[0.14em] text-[#6f675c]">
                  {k}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[500px]">
          <div
            className="absolute inset-x-4 top-10 bottom-14 rounded-full bg-[#f4f1ea]/55 blur-3xl"
            aria-hidden
          />
          <div className="absolute inset-10 rounded-full bg-[#d9ff3f]/25 blur-3xl" aria-hidden />
          <div className="relative aspect-[4/5] w-full">
            <button
              type="button"
              onClick={() => onView(products[0])}
              aria-label="View Original Black details"
              className="floaty relative z-10 block h-full w-full cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/can-original.webp"
                alt="Volt Original Black cold brew can"
                className="h-full w-full object-contain drop-shadow-[0_30px_36px_rgba(20,16,13,0.3)]"
              />
            </button>
            <div
              className="floaty absolute -left-2 top-[32%] z-20 hidden bg-[#14100d] px-3.5 py-2.5 text-[#f4f1ea] shadow-[0_18px_28px_-12px_rgba(20,16,13,0.55)] sm:block md:-left-6"
              style={{ animationDelay: "0.9s" }}
              aria-hidden
            >
              <p className="font-display text-lg leading-none">200mg</p>
              <p className="mt-1 font-body text-[10px] uppercase tracking-[0.16em] text-[#f4f1ea]/60">
                Caffeine
              </p>
            </div>
            <div
              className="floaty absolute -right-1 bottom-[16%] z-20 hidden border border-[#1a1410]/15 bg-[#f4f1ea]/95 px-3.5 py-2.5 shadow-[0_18px_28px_-12px_rgba(20,16,13,0.45)] backdrop-blur-sm sm:block md:-right-4"
              style={{ animationDelay: "1.8s" }}
              aria-hidden
            >
              <p className="font-display text-lg leading-none">0g sugar</p>
              <p className="mt-1 font-body text-[10px] uppercase tracking-[0.16em] text-[#6f675c]">
                Zero crash
              </p>
            </div>
            <div
              className="absolute bottom-3 left-[18%] right-[18%] h-7 rounded-full bg-[#14100d]/25 blur-xl"
              aria-hidden
            />
            <span className="spin-slow absolute -right-3 top-1 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-[#1a1410]/25 bg-[#f4f1ea]/85 backdrop-blur-sm md:h-28 md:w-28">
              <svg viewBox="0 0 100 100" className="h-full w-full p-2" aria-hidden>
                <defs>
                  <path id="circle" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0" fill="none" />
                </defs>
                <text className="fill-[#1a1410] font-display text-[8.5px] uppercase tracking-[0.3em]">
                  <textPath href="#circle">Zero sugar · Zero crash · Zero sugar ·</textPath>
                </text>
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Zero sugar",
    "200mg natural caffeine",
    "Citicoline + adaptogens",
    "Single-origin Colombian",
    "Dairy-free",
    "No crash",
  ];
  return (
    <div className="overflow-hidden border-y border-[#1a1410] bg-[#d9ff3f] py-4 text-[#14100d]">
      <div className="marquee-track flex w-max items-center gap-8">
        {Array.from({ length: 2 }).map((_, copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span key={item + copy} className="flex items-center gap-8">
                <span className="font-display text-sm uppercase tracking-[0.18em]">
                  {item}
                </span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M13.2 2 4 13.6h6.2L9.4 22l9.4-12.1h-6.4L13.2 2Z" fill="currentColor" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Products({ onView }: { onView: (p: Product) => void }) {
  return (
    <section id="shop" className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
      <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-3 text-[#6f675c]">The lineup</p>
          <h2 className="display-lg text-[clamp(36px,5.5vw,68px)]">
            Pick your fuel<span className="text-[#1a1410]/25">.</span>
          </h2>
        </div>
        <p className="max-w-sm font-body text-sm leading-relaxed text-[#6f675c]">
          Three small-batch roasts, one clean formula. Cold-steeped for depth
          and dosed to carry you past the afternoon wall.
        </p>
      </div>

      <div className="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onView={onView} />
        ))}
      </div>

      <div className="reveal mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1a1410]/15 pt-5 font-body text-[12px] text-[#6f675c]">
        <p>Free shipping on orders over $80 · Ships in 1–2 business days</p>
        <p>Subscribe & save 15% — cancel anytime</p>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  onView,
}: {
  product: (typeof products)[number];
  onView: (p: Product) => void;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="product-card group">
      <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#f7f4ec_0%,#e9e4d8_62%,#ddd6c6_100%)]">
        <button
          type="button"
          onClick={() => onView(product)}
          aria-label={`View ${product.name} details`}
          className="block h-full w-full cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={`${product.name} cold brew`}
            className="can h-full w-full object-contain px-4 py-[9%] drop-shadow-[0_22px_20px_rgba(20,16,13,0.22)]"
          />
        </button>
        <span className="pointer-events-none absolute bottom-3 right-3 hidden bg-[#f4f1ea]/90 px-2 py-1 font-body text-[9px] uppercase tracking-[0.14em] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 sm:block">
          Tap to view
        </span>
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.compareAt && (
            <span className="bg-[#1a1410] px-2.5 py-1 font-display text-[9px] uppercase tracking-[0.18em] text-[#d9ff3f]">
              Best seller
            </span>
          )}
          <span className="bg-[#f4f1ea]/90 px-2.5 py-1 font-body text-[10px] uppercase tracking-[0.14em] backdrop-blur-sm">
            {product.pack}
          </span>
        </div>
        <div className="cta absolute inset-x-3 bottom-3">
          <button
            type="button"
            onClick={handleAdd}
            className="btn-dark w-full !py-3.5"
          >
            {added ? "Added to cart ✓" : `Add — ${money(product.price)}`}
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base uppercase tracking-[0.1em]">
            {product.name}
          </h3>
          <span className="flex items-center gap-1.5 pt-0.5 font-body text-sm">
            {product.compareAt && (
              <s className="text-[11px] text-[#6f675c]">{money(product.compareAt)}</s>
            )}
            {money(product.price)}
          </span>
        </div>
        <p className="mt-1 font-body text-[12px] leading-relaxed text-[#6f675c]">
          {product.tagline}
        </p>
        <div className="mt-2 flex items-center gap-1.5 font-body text-[11px] text-[#6f675c]">
          <Stars rating={product.rating} size={12} />
          <span>
            <span className="text-[#1a1410]">{product.rating.toFixed(1)}</span> ·{" "}
            {product.reviewCount.toLocaleString()} reviews
          </span>
        </div>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {product.notes.map((n) => (
            <li
              key={n}
              className="border border-[#1a1410]/15 px-2 py-0.5 font-body text-[10px] uppercase tracking-[0.1em] text-[#1a1410]/70"
            >
              {n}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={handleAdd}
          className="mt-4 w-full border-t border-[#1a1410]/15 pt-3 text-left font-display text-[10px] uppercase tracking-[0.18em] text-[#1a1410]/60 transition-colors hover:text-[#1a1410] sm:hidden"
        >
          {added ? "Added to cart ✓" : `Add to cart — ${money(product.price)}`}
        </button>
      </div>
    </article>
  );
}

const quizQuestions: {
  q: string;
  options: { label: string; sub: string; scores: Record<string, number> }[];
}[] = [
  {
    q: "How do you take your mornings?",
    options: [
      { label: "Straight black, no fuss", sub: "Bold & unsweetened", scores: { "original-black": 3 } },
      { label: "Warm & cozy", sub: "Comforting, gentle start", scores: { "toasted-vanilla": 3 } },
      { label: "Rich & indulgent", sub: "Dessert-level depth", scores: { "smooth-mocha": 3 } },
    ],
  },
  {
    q: "Sweet tooth check?",
    options: [
      { label: "Zero sugar, ever", sub: "Keep it clean", scores: { "original-black": 2, "variety-pack": 1 } },
      { label: "A little sweetness", sub: "Just a touch", scores: { "toasted-vanilla": 2, "smooth-mocha": 1 } },
      { label: "Full dessert mode", sub: "The sweeter the better", scores: { "smooth-mocha": 2, "variety-pack": 1 } },
    ],
  },
  {
    q: "Pick your workday style",
    options: [
      { label: "Deep focus blocks", sub: "One flavour, locked in", scores: { "original-black": 2 } },
      { label: "I like to rotate", sub: "Never the same twice", scores: { "variety-pack": 3 } },
      { label: "Slow & steady mornings", sub: "Ease into the day", scores: { "toasted-vanilla": 2 } },
    ],
  },
];

function Quiz({ onView }: { onView: (p: Product) => void }) {
  const { add } = useCart();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    quizQuestions.map(() => null)
  );
  const [added, setAdded] = useState(false);

  const pick = (optionIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = optionIndex;
      return next;
    });
    setStep((s) => Math.min(s + 1, quizQuestions.length));
  };

  const restart = () => {
    setAnswers(quizQuestions.map(() => null));
    setStep(0);
    setAdded(false);
  };

  const scores: Record<string, number> = {};
  answers.forEach((a, qi) => {
    if (a === null) return;
    const gained = quizQuestions[qi].options[a].scores;
    for (const [id, v] of Object.entries(gained)) {
      scores[id] = (scores[id] ?? 0) + v;
    }
  });
  const winner =
    products.reduce<Product | null>((best, p) => {
      if (!best) return p;
      return (scores[p.id] ?? 0) > (scores[best.id] ?? 0) ? p : best;
    }, null) ?? products[0];
  const done = step >= quizQuestions.length;

  return (
    <section id="quiz" className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
      <div className="reveal grid overflow-hidden border border-[#1a1410]/15 md:grid-cols-[0.85fr_1.15fr]">
        <div className="grain relative hidden flex-col justify-between overflow-hidden bg-[#1a1410] p-8 text-[#f4f1ea] sm:flex md:p-10">
          <div>
            <p className="eyebrow mb-4 text-[#d9ff3f]">60-second flavour quiz</p>
            <h2 className="display-lg text-[clamp(34px,4.5vw,56px)]">
              Find your
              <br />
              can<span className="text-[#d9ff3f]">.</span>
            </h2>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-[#f4f1ea]/60">
              Three quick questions. One perfect match from the lineup — no
              wrong answers, only better mornings.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/can-trio.webp"
            alt=""
            aria-hidden
            className="mt-8 w-full max-w-[320px] object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.45)]"
          />
        </div>

        <div className="bg-[#ece8de] p-6 sm:p-8 md:p-10">
          <div className="sm:hidden">
            <p className="eyebrow mb-3 text-[#6f675c]">60-second flavour quiz</p>
            <h2 className="display-lg text-4xl">
              Find your can<span className="text-[#1a1410]/25">.</span>
            </h2>
          </div>

          {done ? (
            <div key="result" className="quiz-step">
              <p className="eyebrow text-[#6f675c]">Your match</p>
              <div className="mt-5 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={winner.image}
                  alt={`${winner.name} cold brew can`}
                  className="h-52 w-auto shrink-0 object-contain drop-shadow-[0_24px_24px_rgba(20,16,13,0.3)]"
                />
                <div>
                  <h3 className="display-lg text-3xl sm:text-4xl">{winner.name}</h3>
                  <p className="mt-1.5 font-body text-sm text-[#6f675c]">
                    {winner.tagline}
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5 font-body text-[12px] text-[#6f675c]">
                    <Stars rating={winner.rating} size={13} />
                    <span>
                      <span className="text-[#1a1410]">{winner.rating.toFixed(1)}</span>{" "}
                      · {winner.reviewCount.toLocaleString()} reviews
                    </span>
                  </div>
                  <p className="mt-3 font-display text-xl">
                    {winner.compareAt && (
                      <s className="mr-2 text-sm text-[#6f675c]">
                        {money(winner.compareAt)}
                      </s>
                    )}
                    {money(winner.price)}
                    <span className="ml-2 font-body text-[12px] normal-case tracking-normal text-[#6f675c]">
                      {winner.pack}
                    </span>
                  </p>
                </div>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="btn-dark"
                  onClick={() => {
                    add(winner.id);
                    setAdded(true);
                    window.setTimeout(() => setAdded(false), 1600);
                  }}
                >
                  {added ? "Added to cart ✓" : `Add to cart — ${money(winner.price)}`}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => onView(winner)}
                >
                  View details
                </button>
                <button
                  type="button"
                  onClick={restart}
                  className="font-body text-[12px] uppercase tracking-[0.14em] text-[#6f675c] underline underline-offset-4 hover:text-[#1a1410]"
                >
                  Retake quiz
                </button>
              </div>
            </div>
          ) : (
            <div key={step} className="quiz-step">
              <div className="flex items-center gap-4">
                <span className="font-body text-[12px] uppercase tracking-[0.16em] text-[#6f675c]">
                  Question {step + 1} of {quizQuestions.length}
                </span>
                <div className="flex flex-1 gap-1.5" aria-hidden>
                  {quizQuestions.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 transition-colors duration-500 ${
                        i <= step ? "bg-[#1a1410]" : "bg-[#1a1410]/15"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="display-lg mt-6 text-[clamp(26px,3.4vw,38px)]">
                {quizQuestions[step].q}
              </h3>

              <div className="mt-6 grid gap-2.5">
                {quizQuestions[step].options.map((opt, i) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => pick(i)}
                    className="group flex w-full items-center justify-between gap-4 border border-[#1a1410]/20 bg-[#f4f1ea] px-5 py-4 text-left transition-colors duration-300 hover:border-[#1a1410] hover:bg-[#1a1410] hover:text-[#f4f1ea]"
                  >
                    <span>
                      <span className="block font-display text-sm uppercase tracking-[0.1em]">
                        {opt.label}
                      </span>
                      <span className="mt-0.5 block font-body text-[12px] opacity-60">
                        {opt.sub}
                      </span>
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M4 12h16m-6-6 6 6-6 6" />
                    </svg>
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className={`font-body text-[12px] uppercase tracking-[0.14em] text-[#6f675c] underline underline-offset-4 hover:text-[#1a1410] ${
                    step === 0 ? "invisible" : ""
                  }`}
                >
                  Back
                </button>
                <p className="font-body text-[12px] text-[#6f675c]">
                  Takes about 10 seconds
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function StickyMobileCta() {
  const { add, isOpen } = useCart();
  const show = useScrolled(650);
  const full = products.find((p) => p.id === "variety-pack") ?? products[3];
  return (
    <div
      aria-hidden={!show || isOpen}
      className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-500 md:hidden ${
        show && !isOpen ? "translate-y-0" : "translate-y-[120%]"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-3 mb-3 flex items-center justify-between gap-3 bg-[#14100d] px-4 py-3 shadow-[0_20px_40px_-16px_rgba(20,16,13,0.6)]">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.12em] text-[#f4f1ea]">
            {full.name}
          </p>
          <p className="font-body text-[11px] text-[#d9ff3f]">
            12 cans · 3 flavours · {money(full.price)}
          </p>
        </div>
        <button
          type="button"
          tabIndex={show && !isOpen ? 0 : -1}
          onClick={() => add(full.id)}
          className="btn-lime shrink-0 !px-4 !py-2.5"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

function Ingredients() {
  const items = [
    {
      n: "01",
      title: "Single-origin Colombian",
      stat: "18hr",
      statLabel: "cold steep",
      body: "One harvest, cold-steeped for 18 hours in filtered water for low acidity, toasted cocoa notes, and naturally clean caffeine.",
      icon: (
        <path d="M6 3h12v7a6 6 0 0 1-12 0V3Zm3 18v-4m6 4v-4" />
      ),
    },
    {
      n: "02",
      title: "Citicoline",
      stat: "250mg",
      statLabel: "per can",
      body: "250mg of bioavailable citicoline in every can to back sustained attention, mental clarity, and steady recall.",
      icon: <path d="M9 2h6M12 2v4m-7 11a7 7 0 1 0 14 0c0-2.5-1.5-4.5-3-6H8c-1.5 1.5-3 3.5-3 6Z" />,
    },
    {
      n: "03",
      title: "Adaptogens",
      stat: "2",
      statLabel: "root extracts",
      body: "Standardized ashwagandha and rhodiola root extracts balanced to soften jitters and keep energy smooth for hours.",
      icon: <path d="M12 21c0-6 3-10 9-11-1 7-4 10-9 11Zm0 0c0-6-3-10-9-11 1 7 4 10 9 11Zm0 0V9m0 0c2-4 5-5 8-5-1 3-3 5-8 5Zm0 0c-2-4-5-5-8-5 1 3 3 5 8 5Z" />,
    },
  ];

  return (
    <section id="ingredients" className="grain relative overflow-hidden bg-[#1a1410] text-[#f4f1ea]">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/ingredients-bg.webp"
          alt=""
          aria-hidden
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1410] via-[#1a1410]/80 to-[#1a1410]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div className="reveal grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <p className="eyebrow mb-3 text-[#d9ff3f]">Clean fuel, nothing extra</p>
            <h2 className="display-lg max-w-xl text-[clamp(36px,5.5vw,68px)]">
              Whole coffee.
              <br />
              <span className="text-[#f4f1ea]/40">Clear focus.</span>
            </h2>
          </div>
          <p className="body-lg max-w-md leading-relaxed text-[#f4f1ea]/65">
            Real brewed beans — never instant concentrate or mystery blends.
            Every ingredient earns its place in the can.
          </p>
        </div>

        <div className="reveal mt-12 grid gap-px overflow-hidden border border-[#f4f1ea]/15 bg-[#f4f1ea]/15 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="group bg-[#1a1410] p-8 transition-colors duration-500 hover:bg-[#241b15] md:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center border border-[#d9ff3f]/40 text-[#d9ff3f] transition-colors duration-500 group-hover:bg-[#d9ff3f] group-hover:text-[#1a1410]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {item.icon}
                  </svg>
                </span>
                <span className="font-display text-xs tracking-[0.2em] text-[#f4f1ea]/30">
                  {item.n}
                </span>
              </div>
              <h3 className="mt-8 font-display text-xl uppercase tracking-[0.08em]">
                {item.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#f4f1ea]/60">
                {item.body}
              </p>
              <p className="mt-7 flex items-baseline gap-2.5 border-t border-[#f4f1ea]/10 pt-5">
                <span className="font-display text-4xl leading-none text-[#d9ff3f]">
                  {item.stat}
                </span>
                <span className="font-body text-[11px] uppercase tracking-[0.18em] text-[#f4f1ea]/45">
                  {item.statLabel}
                </span>
              </p>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 flex flex-wrap items-center gap-x-10 gap-y-3 font-body text-[11px] uppercase tracking-[0.2em] text-[#f4f1ea]/45">
          <span>100% real coffee</span>
          <span>250mg citicoline</span>
          <span>Ashwagandha + rhodiola</span>
          <span>No artificial sweeteners</span>
        </div>
      </div>
    </section>
  );
}

const reviews = [
  {
    quote:
      "Replaced my two-cup morning routine with one cold can. Sharp through noon and zero trouble sleeping later.",
    name: "Rhea M.",
    role: "Product designer, Bengaluru",
    img: "/img/face-1.webp",
  },
  {
    quote:
      "Toasted Vanilla tastes like real roasted coffee first, vanilla second. Our studio fridge runs out every Thursday.",
    name: "Arjun K.",
    role: "Founder, Mumbai",
    img: "/img/face-2.webp",
  },
  {
    quote:
      "Steady lift with none of the mid-afternoon drop. Finally a canned cold brew that actually tastes freshly steeped.",
    name: "Leah T.",
    role: "Consultant, Singapore",
    img: "/img/face-3.webp",
  },
];

function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
      <div className="reveal mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-3 text-[#6f675c]">Word on the street</p>
          <h2 className="display-lg text-[clamp(36px,5.5vw,68px)]">
            Good coffee.
            <br />
            Loud reviews<span className="text-[#1a1410]/25">.</span>
          </h2>
        </div>
        <div className="flex items-center gap-3 font-body text-sm text-[#6f675c]">
          <Stars rating={4.9} size={16} />
          4.9 / 5 — 2,400+ verified cups
        </div>
      </div>

      <div className="reveal grid gap-4 md:grid-cols-3">
        {reviews.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col border border-[#1a1410]/15 bg-[#ece8de] p-7 transition-transform duration-500 hover:-translate-y-1"
          >
            <Stars rating={5} size={14} className="mb-4" />
            <blockquote className="font-body text-lg leading-snug text-[#1a1410]/85">
              “{r.quote}”
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-3 pt-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={r.img}
                alt=""
                className="h-10 w-10 rounded-full object-cover grayscale"
              />
              <div>
                <p className="font-display text-[12px] uppercase tracking-[0.12em]">
                  {r.name}
                </p>
                <p className="font-body text-[11px] text-[#6f675c]">{r.role}</p>
              </div>
              <span className="ml-auto inline-flex items-center gap-1 border border-[#1a1410]/20 px-2 py-1 font-body text-[9px] uppercase tracking-[0.12em] text-[#1a1410]/70">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
                  <path d="M4 12.5 9.5 18 20 6.5" />
                </svg>
                Verified
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "How much caffeine is in each can?",
    a: "Each 335ml can delivers around 200mg of natural caffeine — roughly a double espresso — extracted directly from single-origin Colombian beans.",
  },
  {
    q: "What is inside the focus stack?",
    a: "Every can combines 250mg of citicoline with standardized ashwagandha and rhodiola root. Citicoline backs clarity and recall, while the adaptogens help smooth out caffeine spikes.",
  },
  {
    q: "How much sugar does it have?",
    a: "Original Black has 0g sugar. Toasted Vanilla and Smooth Mocha are lightly sweetened, dairy-free, and stay under 5g of sugar per can.",
  },
  {
    q: "How do subscriptions work?",
    a: "Choose your flavors and delivery cadence — every 4, 6, or 8 weeks. Save 15% on every box, swap flavors, pause, or cancel anytime online.",
  },
  {
    q: "Where do you ship?",
    a: "Across India and the US, with new regions opening soon. Orders over $80 ship free and dispatch within 1–2 business days.",
  },
];

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal">
          <p className="eyebrow mb-3 text-[#6f675c]">Straight answers</p>
          <h2 className="display-lg text-[clamp(36px,5vw,60px)]">
            Ask us
            <br />
            anything<span className="text-[#1a1410]/25">.</span>
          </h2>
          <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-[#6f675c]">
            Still curious? Write to{" "}
            <a
              href="mailto:hello@voltbrew.co"
              className="text-[#1a1410] underline decoration-[#1a1410]/30 underline-offset-4 hover:decoration-[#1a1410]"
            >
              hello@voltbrew.co
            </a>{" "}
            and a human answers within a day.
          </p>
        </div>

        <div className="reveal border-t border-[#1a1410]/20">
          {faqs.map((f) => (
            <details key={f.q} className="faq group border-b border-[#1a1410]/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-sm uppercase tracking-[0.06em] md:text-base">
                  {f.q}
                </span>
                <span className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center border border-[#1a1410]/25 text-lg leading-none">
                  +
                </span>
              </summary>
              <p className="max-w-xl pb-6 font-body text-sm leading-relaxed text-[#6f675c]">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  const { add } = useCart();
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
      <div className="grain relative overflow-hidden bg-[#d9ff3f]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 160% at 82% 45%, #ecff9c 0%, #d9ff3f 46%, #cdeb2b 100%)",
          }}
          aria-hidden
        />
        <svg
          className="absolute -right-16 top-1/2 h-[150%] w-auto -translate-y-1/2 text-[#14100d] opacity-[0.06]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M13.2 2 4 13.6h6.2L9.4 22l9.4-12.1h-6.4L13.2 2Z" />
        </svg>
        <div className="relative grid items-center gap-8 px-7 py-14 md:grid-cols-[1.2fr_0.8fr] md:px-14 md:py-20">
          <div>
            <p className="eyebrow mb-4 text-[#14100d]/70">Fresh batch drop</p>
            <h2 className="display-xl text-[clamp(40px,6.5vw,88px)] text-[#14100d]">
              Stock the fridge.
              <br />
              Stay charged.
            </h2>
            <p className="mt-5 max-w-sm font-body text-base leading-relaxed text-[#14100d]/75">
              Take 10% off your first case plus a complimentary bonus can on
              starter orders while this batch lasts. Use code{" "}
              <strong className="font-display tracking-[0.08em]">VOLT10</strong>{" "}
              in your cart.
            </p>
            <button
              type="button"
              onClick={() => add("variety-pack")}
              className="btn-dark mt-8 !bg-[#14100d] !border-[#14100d]"
            >
              Order the full set
            </button>
          </div>
          <div className="relative mx-auto w-full max-w-[380px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/can-trio.webp"
              alt="Volt cold brew variety pack — three flavors"
              className="floaty w-full object-contain drop-shadow-[0_30px_30px_rgba(20,16,13,0.25)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
