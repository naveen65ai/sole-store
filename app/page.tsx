"use client";

import { useState } from "react";
import { CartProvider, money, useCart } from "@/app/lib/cart";
import { products } from "@/app/lib/products";
import { Navbar } from "@/app/components/Navbar";
import { CartDrawer } from "@/app/components/CartDrawer";
import { Footer } from "@/app/components/Footer";
import { useReveal } from "@/app/lib/hooks";

export default function Home() {
  return (
    <CartProvider>
      <Chrome />
    </CartProvider>
  );
}

function Chrome() {
  useReveal();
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
        <Hero />
        <Marquee />
        <Products />
        <Ingredients />
        <Reviews />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}

function Hero() {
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

        <div className="relative mx-auto w-full max-w-[440px]">
          <div className="absolute -inset-6 rounded-full bg-[#d9ff3f]/35 blur-2xl" aria-hidden />
          <div className="relative aspect-square w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/can-original.webp"
              alt="Volt Original Black cold brew can"
              className="floaty relative z-10 h-full w-full object-contain drop-shadow-[0_28px_32px_rgba(20,16,13,0.28)]"
            />
            <div
              className="absolute bottom-2 left-[12%] right-[12%] h-6 rounded-full bg-[#14100d]/20 blur-xl"
              aria-hidden
            />
            <span className="spin-slow absolute -right-2 top-4 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-[#1a1410]/25 bg-[#f4f1ea]/80 backdrop-blur-sm md:h-28 md:w-28">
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
          <div className="absolute -left-2 bottom-4 z-20 bg-[#1a1410] px-4 py-3 text-[#f4f1ea] md:bottom-8">
            <p className="font-display text-[10px] uppercase tracking-[0.22em] text-[#d9ff3f]">
              Cold brew, charged
            </p>
            <p className="font-body text-[11px] text-[#f4f1ea]/70">
              Single-origin · 18hr steep
            </p>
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

function Products() {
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
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="reveal mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1a1410]/15 pt-5 font-body text-[12px] text-[#6f675c]">
        <p>Free shipping on orders over $80 · Ships in 1–2 business days</p>
        <p>Subscribe & save 15% — cancel anytime</p>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={`${product.name} cold brew`}
          className="can h-full w-full object-contain px-4 py-[9%] drop-shadow-[0_22px_20px_rgba(20,16,13,0.22)]"
        />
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

function Ingredients() {
  const items = [
    {
      n: "01",
      title: "Single-origin Colombian",
      body: "One harvest, cold-steeped for 18 hours in filtered water for low acidity, toasted cocoa notes, and naturally clean caffeine.",
      icon: (
        <path d="M6 3h12v7a6 6 0 0 1-12 0V3Zm3 18v-4m6 4v-4" />
      ),
    },
    {
      n: "02",
      title: "Citicoline",
      body: "250mg of bioavailable citicoline in every can to back sustained attention, mental clarity, and steady recall.",
      icon: <path d="M9 2h6M12 2v4m-7 11a7 7 0 1 0 14 0c0-2.5-1.5-4.5-3-6H8c-1.5 1.5-3 3.5-3 6Z" />,
    },
    {
      n: "03",
      title: "Adaptogens",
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
          <span className="flex text-[#1a1410]" aria-label="4.9 out of 5 stars">
            {"★★★★★"}
          </span>
          4.9 / 5 — 2,400+ verified cups
        </div>
      </div>

      <div className="reveal grid gap-4 md:grid-cols-3">
        {reviews.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col border border-[#1a1410]/15 bg-[#ece8de] p-7 transition-transform duration-500 hover:-translate-y-1"
          >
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
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/cta-bg.webp"
            alt=""
            aria-hidden
            className="h-full w-full object-cover opacity-25 mix-blend-multiply"
          />
        </div>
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
              starter orders while this batch lasts.
            </p>
            <button
              type="button"
              onClick={() => add("variety-pack")}
              className="btn-dark mt-8 !bg-[#14100d] !border-[#14100d]"
            >
              Order the full set
            </button>
          </div>
          <div className="relative mx-auto w-full max-w-[340px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/can-variety.webp"
              alt="Volt variety pack"
              className="floaty w-full object-contain drop-shadow-[0_30px_30px_rgba(20,16,13,0.28)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
