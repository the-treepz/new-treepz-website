"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
// import TreepzNav from "@/components/treepz-nav";

const rows = [
  {
    title: "Ticketing",
    before:
      "Cash at the gate, paper tickets, and no count of who actually travelled.",
    after:
      "Tickets sold at kiosks, by app or by staff — every one counted.",
  },
  {
    title: "Payment",
    before:
      "Cash changes hands all day. Some of it never reaches the books.",
    after:
      "Cashless fares by app, wallet or bank transfer, each with a record.",
  },
  {
    title: "Trip records",
    before:
      "Paper ledgers, guesswork and arguments at the end of the day.",
    after:
      "Every trip recorded by bus, route and driver, live.",
  },
  {
    title: "Growth",
    before:
      "No proof of earnings, so banks won't finance new buses.",
    after:
      "A real trip history operators can take to banks and financiers.",
  },
];

const story = [
  "Ground transportation is complex.",
  "We make it simple.",
  "One system for ticketing, payment and records.",
  "No more paper. No more guesswork.",
  "Every trip recorded, so you see your real earnings and demand.",
];

function BeforeAfter() {
  return (
    <section className="px-5 pb-16 sm:px-10 lg:px-[5vw] lg:pb-20">
      <div className="mx-auto max-w-[1280px] border-t border-[#E6E6E3]">
        {rows.map((row) => (
          <div
            key={row.title}
            className="grid grid-cols-1 items-start gap-5 border-b border-[#E6E6E3] py-7 md:grid-cols-[0.8fr_1fr_1fr] lg:gap-10"
          >
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              {row.title}
            </h3>

            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#8A8A86]">
                BEFORE
              </span>
              <p className="text-base leading-relaxed text-[#5E5E5A]">
                {row.before}
              </p>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#B07A00]">
                WITH TREEPZ
              </span>
              <p className="text-base leading-relaxed text-[#0A0A0A]">
                {row.after}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PaperLedger() {
  const ledger = [
    ["Bus 04", "6?", "₦ —"],
    ["Bus 11", "—", "₦ ??"],
    ["Bus 17", "4", "₦ ?"],
    ["Bus 23", "?", "owing"],
  ];

  return (
    <div className="absolute inset-5 flex rotate-[-2.5deg] flex-col gap-3 rounded-md bg-[#FBF8EF] p-5 text-[#3A3A38] shadow-2xl transition-all duration-1000 ease-out sm:inset-8 sm:p-7">
      <div className="flex justify-between border-b border-[#D9D2BF] pb-2 font-handwriting text-xl text-[#8A8A86]">
        <span>Bus</span>
        <span>Trips</span>
        <span>Cash</span>
      </div>

      {ledger.map((item) => (
        <div
          key={item[0]}
          className="flex justify-between border-b border-[#EBE5D3] pb-2 font-handwriting text-2xl"
        >
          <span>{item[0]}</span>
          <span>{item[1]}</span>
          <span>{item[2]}</span>
        </div>
      ))}

      <span className="mt-auto font-mono text-[10px] tracking-widest text-[#8A8A86]">
        BEFORE · PAPER AND GUESSWORK
      </span>
    </div>
  );
}

function Dashboard() {
  const trips = [
    ["CMS → Ajah", "Card · recorded"],
    ["Ajah → CMS", "Wallet · recorded"],
    ["CMS → Ajah", "Transfer · recorded"],
  ];

  return (
    <div className="absolute inset-5 flex translate-y-0 scale-100 flex-col gap-3 text-white sm:inset-8">
      <Card className="border-white/10 bg-white/5 text-white backdrop-blur-xl">
        <CardContent className="flex items-center justify-between p-4">
          <img
            src="/assets/site/logo-white.png"
            alt="Treepz"
            className="h-4 w-auto"
          />

          <Badge className="gap-2 border-0 bg-transparent font-mono text-[10px] tracking-widest text-[#BFD9FF]">
            <span className="h-2 w-2 rounded-full bg-[#FFC044] shadow-[0_0_10px_#FFC044]" />
            LIVE · TODAY
          </Badge>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Trips", value: "37" },
          { label: "Passengers boarded", value: "1,697" },
        ].map((item) => (
          <Card
            key={item.label}
            className="border-white/10 bg-white/5 text-white"
          >
            <CardContent className="flex flex-col gap-2 p-4 sm:p-5">
              <span className="text-xs text-[#B8B8B4]">
                {item.label}
              </span>
              <span className="font-display text-3xl font-semibold tracking-tight">
                {item.value}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-white/10 bg-white/5 text-white transition-all duration-700">
        <CardContent className="flex flex-col gap-2 p-5">
          <span className="text-xs text-[#B8B8B4]">
            Fares paid, cashless
          </span>
          <span className="font-display text-4xl font-semibold tracking-tight text-[#FFC044] sm:text-5xl">
            ₦1,240,300
          </span>
        </CardContent>
      </Card>

      <Card className="flex-1 overflow-hidden border-white/10 bg-white/5 text-white">
        <CardContent className="space-y-0 px-5 py-2">
          {trips.map((trip, index) => (
            <div key={index}>
              <div className="flex items-center justify-between gap-2 py-3 text-xs sm:text-[13px]">
                <span>{trip[0]}</span>
                <span className="text-right text-[#B8B8B4]">
                  {trip[1]}
                </span>
              </div>
              {index !== trips.length - 1 && (
                <Separator className="bg-white/10" />
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const distance = rect.height - window.innerHeight;

        const next = Math.min(
          0.999,
          Math.max(0, -rect.top / Math.max(distance, 1))
        );

        setProgress(next);
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const activeIndex = Math.min(4, Math.floor(progress * 5));
  const showDashboard = activeIndex >= 2;

  return (
    <section
      ref={sectionRef}
      className="relative h-[100vh] bg-white"
    >
      <div className="sticky top-0 grid h-svh max-h-svh grid-cols-1 content-center items-center gap-7 overflow-hidden px-5 py-20 lg:mx-auto lg:max-w-[1280px] lg:grid-cols-2 lg:gap-[5vw] lg:px-[5vw]">
        {/* Story text */}
        <div className="flex flex-col gap-7">
          <div className="flex items-center gap-4 font-mono">
            <span className="shrink-0 text-xs tracking-[0.18em] text-[#5E5E5A]">
              HOW IT WORKS
            </span>

            <div className="relative h-px flex-1 bg-[#E6E6E3]">
              <div
                className="absolute left-0 top-0 h-px bg-[#0A0A0A] transition-all duration-200"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 lg:gap-3">
            {story.map((line, index) => (
              <p
                key={line}
                className="font-display text-[clamp(22px,3.2vw,48px)] font-semibold leading-[1.06] tracking-[-0.035em] transition-all duration-700 ease-out"
                style={{
                  color:
                    index === activeIndex
                      ? "#0A0A0A"
                      : index < activeIndex
                        ? "#B8B8B4"
                        : "#D2D2CE",
                  transform:
                    index === activeIndex
                      ? "translateX(12px)"
                      : "translateX(0)",
                }}
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Visual transformation */}
        <div className="relative h-[36vh] min-h-[220px] overflow-hidden rounded-[28px] bg-[#0A0A0A] bg-[linear-gradient(rgba(191,217,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(191,217,255,.06)_1px,transparent_1px)] bg-[size:40px_40px] lg:h-[min(64vh,580px)]">
          <div
            className="absolute inset-0 transition-all duration-1000 ease-out"
            style={{
              opacity: showDashboard ? 0 : 1,
              transform: showDashboard
                ? "rotate(-8deg) translateY(-60px) scale(.9)"
                : activeIndex === 1
                  ? "rotate(-1deg)"
                  : "rotate(-2.5deg)",
            }}
          >
            <PaperLedger />
          </div>

          <div
            className="absolute inset-0 transition-all duration-1000 ease-out"
            style={{
              opacity: showDashboard ? 1 : 0,
              transform: showDashboard
                ? "translateY(0) scale(1)"
                : "translateY(40px) scale(.96)",
            }}
          >
            <Dashboard />
          </div>

          {showDashboard && (
            <div
              className="pointer-events-none absolute inset-8 rounded-2xl transition-all duration-700"
              style={{
                border:
                  activeIndex === 4
                    ? "1px solid #FFC044"
                    : "1px solid transparent",
                boxShadow:
                  activeIndex === 4
                    ? "0 0 40px rgba(255,192,68,.25)"
                    : "none",
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default function ProblemPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-[#0A0A0A] antialiased">
      {/* <TreepzNav /> */}

      {/* Hero */}
      <section className="px-5 pb-12 pt-32 sm:px-10 lg:px-[5vw] lg:pb-20 lg:pt-[190px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6">
          <span className="font-mono text-xs tracking-[0.18em] text-[#5E5E5A]">
            THE PROBLEM WE SOLVE
          </span>

          <h1 className="max-w-[1100px] font-display text-[clamp(44px,6.6vw,104px)] font-semibold leading-[0.95] tracking-[-0.045em] [text-wrap:balance]">
            Ground transportation is complex. We make it simple.
          </h1>

          <p className="max-w-[680px] text-[clamp(17px,1.5vw,20px)] leading-[1.55] text-[#2A2A2A] [text-wrap:pretty]">
            Most parks, school runs and staff buses still run on
            cash, paper and phone calls. Nobody can see the whole
            operation, so nobody can plan it, prove it or grow it.
            Treepz puts it all on one system.
          </p>
        </div>
      </section>

      <BeforeAfter />

      <StorySection />

      {/* CTA */}
      <section className="bg-[#0A0A0A] px-5 py-24 text-white sm:px-10 lg:px-[5vw] lg:py-36">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-7">
          <h2 className="max-w-[900px] font-display text-[clamp(36px,5vw,76px)] font-semibold leading-none tracking-[-0.04em]">
            See it running at your park, campus or company.
          </h2>

          <div className="flex flex-wrap gap-3">
            <Button
              asChild
              className="h-auto rounded-full bg-[#FFC044] px-7 py-4 text-[15px] font-semibold text-[#0A0A0A] hover:bg-[#FFCF6B]"
            >
              <a href="book-a-demo.html">
                Book a demo
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-auto rounded-full border-white/30 bg-transparent px-7 py-4 text-[15px] text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              <a href="blog.html?post=tmo-live-at-cms">
                Read the CMS T&M story
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0A0A0A] px-5 py-8 text-[#8A8A86] sm:px-10 lg:px-[5vw]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em]">
          <span>© 2026 TREEPZ</span>
          <a
            href="mailto:marketing@treepz.com"
            className="text-[#D8D8D4] transition-colors hover:text-[#FFC044]"
          >
            MARKETING@TREEPZ.COM
          </a>
        </div>
      </footer>
    </main>
  );
}
