
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import TrustedSection from "./trusted-section";
import { useRouter } from "next/navigation";

export default function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const updateProgress = () => {
      cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        const section = trackRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const distance = section.offsetHeight - window.innerHeight;

        const next = Math.min(
          1,
          Math.max(0, -rect.top / Math.max(distance, 1))
        );

        setProgress(next);
      });
    };

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });
    window.addEventListener("resize", updateProgress);

    updateProgress();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const subtitleOpacity = Math.min(
    1,
    Math.max(0, (progress - 0.12) * 5)
  );

  const imageScale = 1.14 - progress * 0.14;
const navigate = useRouter()
  return (
    <>
      <section
        id="top"
        ref={trackRef}
        data-theme="light"
        data-screen-label="Hero"
        className="relative h-[280vh] bg-[#0A0A0A]"
      >
        {/* Sticky hero container */}
        <div className="sticky top-0 h-svh w-full overflow-hidden bg-[#E9A565]">

          {/* Background image */}
          <Image
            src="/assets/site/hero.jpg"
            alt="A white Treepz bus on a Lagos lagoon road at sunset, with the Lekki-Ikoyi bridge in the distance"
            fill
            priority
            sizes="100vw"
            className="absolute inset-0 z-0 object-cover object-[50%_100%] will-change-transform"
            style={{
              transform: `scale(${imageScale})`,
              transformOrigin: "50% 100%",
            }}
          />

          {/* Background gradient */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(255,236,210,0.25)_0%,rgba(255,236,210,0)_45%,rgba(10,10,10,0)_70%,rgba(10,10,10,0.45)_100%)]" />

          {/* Hero content */}
          <div className="absolute inset-x-0 top-[clamp(84px,12vh,160px)] z-20 flex flex-col items-center gap-[clamp(16px,2.6vh,28px)] px-6 text-center">

            <h1
              data-hero-h1
              className="max-w-[1200px] font-display text-[clamp(38px,min(6.6vw,10vh),108px)] font-semibold leading-[0.96] tracking-[-0.045em] text-[#0A0A0A] [text-wrap:balance]"
            >
              Made for the people who move people
            </h1>

            {/* Subtitle and CTAs */}
            <div
              data-hsub
              className="flex max-w-[600px] flex-col items-center gap-[clamp(14px,2.2vh,22px)] transition-all duration-500 ease-out"
              style={{
                opacity: subtitleOpacity,
                transform: `translateY(${(1 - subtitleOpacity) * 16}px)`,
              }}
            >
              <p className="text-[clamp(15px,min(1.3vw,2.2vh),18px)] leading-[1.5] text-[#1A1A1A] [text-wrap:pretty]">
                From the park gate to the back office, Treepz runs your whole
                ground transport operation in one place.
              </p>

              <div className="flex flex-wrap justify-center gap-2.5">
                <Button
                  onClick={() => {
                    navigate.push("/book-a-demo")
                  }}
                  className="h-auto rounded-full bg-[#0A0A0A] px-[26px] py-[15px] text-[15px] font-semibold text-white hover:bg-[#222] hover:text-[#FFC044]"
                >
                  Book a demo
                </Button>

                <Button
                  render={<Link href="#products" />}
                  variant="outline"
                  className="h-auto rounded-full border border-black/30 bg-white/35 px-[26px] py-[15px] text-[15px] font-medium text-[#0A0A0A] backdrop-blur-xl hover:border-black hover:bg-white/50 hover:text-[#0A0A0A]"
                >
                  See the products
                </Button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Trusted businesses */}
      <section className="trusted flex flex-col gap-8">
        <TrustedSection />
      </section>
    </>
  );
}
