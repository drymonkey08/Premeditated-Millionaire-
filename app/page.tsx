"use client";

import { useState } from "react";

const PILLARS = [
  {
    label: "MIND",
    icon: "◈",
    headline: "Rewire How You Think About Wealth",
    body:
      "Most people are broke because of what they believe — not what they earn. We dismantle the poverty mindset, rebuild the identity, and give you the mental framework that wealthy people operate from.",
    items: ["Belief systems & identity shifts", "Discipline & daily habits", "Book breakdowns that rewire your brain"],
  },
  {
    label: "MONEY",
    icon: "◆",
    headline: "Learn What School Never Taught You",
    body:
      "Financial literacy is the gap between where you are and where you want to be. Credit, assets, income types, compound interest — the fundamentals that change everything once you actually understand them.",
    items: ["Financial literacy fundamentals", "Income streams & wealth building", "Budgeting, credit, and asset strategy"],
  },
  {
    label: "MOVES",
    icon: "◉",
    headline: "Build Systems That Work Without You",
    body:
      "Knowledge without execution is just theory. We show you the AI tools, automations, and workflows that actually let one person run a business, generate income, and scale — without burnout.",
    items: ["AI tools that save time & make money", "Automations & workflow building", "Content systems & income execution"],
  },
];

const PRODUCTS = [
  {
    tag: "FREE",
    title: "PM Starter Pack",
    description:
      "The blueprint that started it all. 50 books that rewire your mindset, 3 core wealth principles, and the exact framework to start moving. Zero cost. No excuses.",
    cta: "Get It Free",
    href: "#subscribe",
    gold: true,
  },
  {
    tag: "$27",
    title: "Resource Library",
    description:
      "Every PDF, guide, Notion template, and ebook in the PM vault. Financial literacy 101, mindset reset guide, AI starter kit, and more. One payment, lifetime access.",
    cta: "Get Access",
    href: "#",
    gold: false,
  },
  {
    tag: "$47/mo",
    title: "PM Inner Circle",
    description:
      "The community for people actually doing the work. Monthly workflow drops, book of the month breakdown, accountability, and direct access to everything PM builds.",
    cta: "Join the Circle",
    href: "#",
    gold: false,
  },
];

function SubscribeForm({ variant = "hero" }: { variant?: "hero" | "section" }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex items-center gap-3" style={{ color: "#C9A84C" }}>
        <span className="text-2xl">✓</span>
        <p className="font-semibold text-lg font-[family-name:var(--font-barlow)]">
          You&apos;re in. Check your email for the PM Starter Pack.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={variant === "hero" ? "w-full max-w-lg" : "w-full"}>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
          className="flex-1 px-5 py-4 bg-[#1a1a1a] border border-[#333] text-white placeholder-[#555] focus:outline-none focus:border-[#C9A84C] transition-colors text-base font-[family-name:var(--font-barlow)]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-8 py-4 font-bold text-sm tracking-widest uppercase transition-colors disabled:opacity-60 whitespace-nowrap font-[family-name:var(--font-barlow)]"
          style={{ backgroundColor: "#C9A84C", color: "#0a0a0a" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#E8C97A")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C9A84C")}
        >
          {status === "loading" ? "Sending..." : "Get The Blueprint"}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-red-400 text-sm font-[family-name:var(--font-barlow)]">Something went wrong. Try again.</p>
      )}
      <p className="mt-3 text-[#555] text-xs font-[family-name:var(--font-barlow)]">
        Free. No spam. Unsubscribe anytime.
      </p>
    </form>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Navbar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm"
        style={{ backgroundColor: "rgba(10,10,10,0.92)", borderBottom: "1px solid #1a1a1a" }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl tracking-widest text-white font-[family-name:var(--font-bebas)]">
            PM
          </span>
          <a
            href="#subscribe"
            className="px-5 py-2 text-xs tracking-widest uppercase font-semibold transition-colors font-[family-name:var(--font-barlow)]"
            style={{ border: "1px solid #C9A84C", color: "#C9A84C" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#C9A84C";
              e.currentTarget.style.color = "#0a0a0a";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#C9A84C";
            }}
          >
            Get The Blueprint
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-28 px-6 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
          style={{ backgroundColor: "rgba(201,168,76,0.05)", filter: "blur(120px)" }}
        />
        <div className="relative max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8" style={{ backgroundColor: "#C9A84C" }} />
            <span
              className="text-xs tracking-[0.3em] uppercase font-semibold font-[family-name:var(--font-barlow)]"
              style={{ color: "#C9A84C" }}
            >
              Mind. Money. Moves.
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-bebas)] text-[72px] sm:text-[96px] lg:text-[128px] leading-[0.9] tracking-wide mb-8">
            <span className="block text-white">WEALTH ISN&apos;T</span>
            <span className="block text-white">LUCK.</span>
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 50%, #C9A84C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              IT&apos;S PREMEDITATED.
            </span>
          </h1>

          <p className="text-xl leading-relaxed max-w-2xl mb-4 font-[family-name:var(--font-barlow)] font-light" style={{ color: "#888" }}>
            Where I&apos;m from, &quot;premeditated&quot; only meant one thing.{" "}
            <span className="text-white font-medium">I decided to premeditate something different.</span>{" "}
            Millions.
          </p>
          <p className="text-lg leading-relaxed max-w-2xl mb-12 font-[family-name:var(--font-barlow)] font-light" style={{ color: "#666" }}>
            The difference between wealth and poverty isn&apos;t always income — it&apos;s knowledge.
            PM exists to close that gap. No hand-outs. No shortcuts. Just the blueprint.
          </p>

          <SubscribeForm variant="hero" />

          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-2">
              {["#C9A84C", "#888", "#555", "#333"].map((color, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full"
                  style={{ backgroundColor: color, border: "2px solid #0a0a0a" }}
                />
              ))}
            </div>
            <p className="text-sm font-[family-name:var(--font-barlow)]" style={{ color: "#555" }}>
              Join the movement. The blueprint is free.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)" }}
        />
      </div>

      {/* 3 Pillars */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p
              className="text-xs tracking-[0.3em] uppercase font-semibold mb-4 font-[family-name:var(--font-barlow)]"
              style={{ color: "#C9A84C" }}
            >
              The Framework
            </p>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl text-white tracking-wide">
              EVERYTHING YOU NEED.
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                NOTHING YOU DON&apos;T.
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px" style={{ backgroundColor: "#1a1a1a" }}>
            {PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="flex flex-col gap-6 p-8 transition-colors"
                style={{ backgroundColor: "#0a0a0a" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#111")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0a0a0a")}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl" style={{ color: "#C9A84C" }}>{pillar.icon}</span>
                  <span className="font-[family-name:var(--font-bebas)] text-3xl tracking-widest text-white">
                    {pillar.label}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-lg leading-snug font-[family-name:var(--font-barlow)]">
                  {pillar.headline}
                </h3>
                <p className="text-sm leading-relaxed font-[family-name:var(--font-barlow)] font-light" style={{ color: "#666" }}>
                  {pillar.body}
                </p>
                <ul className="space-y-2 mt-auto pt-2" style={{ borderTop: "1px solid #1a1a1a" }}>
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-[family-name:var(--font-barlow)]"
                      style={{ color: "#555" }}
                    >
                      <span style={{ color: "#C9A84C" }} className="mt-0.5">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Story Quote */}
      <section className="py-24 px-6" style={{ backgroundColor: "#111" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-8 font-[family-name:var(--font-barlow)]"
            style={{ color: "#C9A84C" }}
          >
            Why PM Exists
          </p>
          <blockquote className="font-[family-name:var(--font-bebas)] text-4xl sm:text-5xl lg:text-6xl leading-tight text-white mb-12">
            &ldquo;I&apos;M NOT A MILLIONAIRE YET.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              BUT I KNOW THE PATH.
            </span>{" "}
            AND I&apos;M SHARING EVERY STEP.&rdquo;
          </blockquote>
          <p
            className="text-lg leading-relaxed max-w-2xl mx-auto font-[family-name:var(--font-barlow)] font-light"
            style={{ color: "#777" }}
          >
            Most wealth gurus claim they&apos;ve already made it. PM is different. This is a real-time journey —
            the skills, tools, knowledge, and systems being used to build financial freedom.
            No fake flexing. No manufactured success. Just the blueprint, shared as it&apos;s built.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p
              className="text-xs tracking-[0.3em] uppercase font-semibold mb-4 font-[family-name:var(--font-barlow)]"
              style={{ color: "#C9A84C" }}
            >
              The Ecosystem
            </p>
            <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl text-white tracking-wide">
              START FREE.
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                SCALE AS YOU GROW.
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {PRODUCTS.map((product) => (
              <div
                key={product.title}
                className="relative flex flex-col gap-5 p-8"
                style={{
                  border: product.gold ? "1px solid #C9A84C" : "1px solid #1a1a1a",
                  backgroundColor: product.gold ? "#111" : "#0d0d0d",
                }}
              >
                {product.gold && (
                  <div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: "linear-gradient(to right, transparent, #C9A84C, transparent)" }}
                  />
                )}
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs tracking-widest font-bold uppercase font-[family-name:var(--font-barlow)]"
                    style={{ color: product.gold ? "#C9A84C" : "#555" }}
                  >
                    {product.tag}
                  </span>
                  {product.gold && (
                    <span
                      className="text-[10px] tracking-widest uppercase px-2 py-0.5 font-[family-name:var(--font-barlow)]"
                      style={{ color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}
                    >
                      Start Here
                    </span>
                  )}
                </div>
                <h3 className="font-[family-name:var(--font-bebas)] text-3xl tracking-wide text-white">
                  {product.title}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1 font-[family-name:var(--font-barlow)] font-light"
                  style={{ color: "#666" }}
                >
                  {product.description}
                </p>
                <a
                  href={product.href}
                  className="mt-2 py-3 text-center text-xs tracking-widest uppercase font-bold font-[family-name:var(--font-barlow)] transition-colors block"
                  style={
                    product.gold
                      ? { backgroundColor: "#C9A84C", color: "#0a0a0a" }
                      : { border: "1px solid #333", color: "#888" }
                  }
                  onMouseEnter={(e) => {
                    if (product.gold) {
                      e.currentTarget.style.backgroundColor = "#E8C97A";
                    } else {
                      e.currentTarget.style.borderColor = "#C9A84C";
                      e.currentTarget.style.color = "#C9A84C";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (product.gold) {
                      e.currentTarget.style.backgroundColor = "#C9A84C";
                    } else {
                      e.currentTarget.style.borderColor = "#333";
                      e.currentTarget.style.color = "#888";
                    }
                  }}
                >
                  {product.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section
        id="subscribe"
        className="py-28 px-6 relative overflow-hidden"
        style={{ backgroundColor: "#111" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, rgba(201,168,76,0.05), transparent)" }}
        />
        <div className="relative max-w-2xl mx-auto text-center">
          <p
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-6 font-[family-name:var(--font-barlow)]"
            style={{ color: "#C9A84C" }}
          >
            The PM Newsletter
          </p>
          <h2 className="font-[family-name:var(--font-bebas)] text-5xl sm:text-6xl text-white tracking-wide mb-6">
            GET THE BLUEPRINT.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              EVERY WEEK. FREE.
            </span>
          </h2>
          <p
            className="text-lg mb-10 font-[family-name:var(--font-barlow)] font-light"
            style={{ color: "#666" }}
          >
            One mindset shift. One financial lesson. One move to make.
            Every Friday — the PM framework delivered to your inbox.
          </p>
          <SubscribeForm variant="section" />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6" style={{ borderTop: "1px solid #1a1a1a" }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-[family-name:var(--font-bebas)] text-xl tracking-widest" style={{ color: "#333" }}>
            PREMEDITATED MILLIONAIRE
          </span>
          <div className="flex items-center gap-6 text-xs tracking-widest uppercase font-[family-name:var(--font-barlow)]" style={{ color: "#444" }}>
            <a href="#" className="transition-colors hover:text-[#C9A84C]">TikTok</a>
            <a href="#" className="transition-colors hover:text-[#C9A84C]">Instagram</a>
            <a href="#" className="transition-colors hover:text-[#C9A84C]">X</a>
          </div>
          <p className="text-xs font-[family-name:var(--font-barlow)]" style={{ color: "#333" }}>
            © 2026 Premeditated Millionaire
          </p>
        </div>
      </footer>
    </div>
  );
}
