<<<<<<< HEAD
export default function HomePage() {
  return null;
=======
"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/features/problem/component/Navbar";
import Products from "@/features/problem/component/Products";
import Hero from "@/features/problem/component/Hero";
import Globe from "@/features/problem/component/Globe";
import { ClosingSection, TestimonialSection } from "@/features/problem/component/testimonial-closing";
import EveryRole from "@/features/problem/component/EveryRole";

export default function Home() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let ctx;

    async function initializeAnimations() {
      const gsapModule = await import("gsap");
      const scrollModule = await import("gsap/ScrollTrigger");

      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        root.querySelectorAll("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
              },
            }
          );
        });

        root.querySelectorAll("[data-parallax]").forEach((element) => {
          const speed = Number(element.dataset.parallax);

          gsap.fromTo(
            element,
            { yPercent: -speed * 100 },
            {
              yPercent: speed * 100,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });
      }, root);

      ScrollTrigger.refresh();
    }

    initializeAnimations();

    return () => {
      ctx?.revert();
    };
  }, []);

  return (
    <main ref={rootRef}>
      <Navbar />

      {/* Hero section goes here */}

      <Hero />

      {/* Roles section goes here */}

      <EveryRole />

      <Products />

      {/* Globe section goes here */}
      <Globe />

      {/* Testimonial section goes here */}
      <TestimonialSection />

      {/* Closing CTA section goes here */}
      <ClosingSection />
    

      {/* Footer goes here */}
    </main>
  );
>>>>>>> origin/feature/main
}
