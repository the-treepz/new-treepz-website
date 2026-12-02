"use client";

import { useEffect, useRef } from "react";
import type { gsap } from "gsap";
// import Navbar from "@/features/problem/component/Navbar";
import Products from "@/features/problem/component/Products";
import Hero from "@/features/problem/component/Hero";
import Globe from "@/features/problem/component/Globe";
import {
  ClosingSection,
  TestimonialSection,
} from "@/features/problem/component/testimonial-closing";
import EveryRole from "@/features/problem/component/EveryRole";
import Navbar from "@/features/problem/component/Navbar";
import Footer from "@/features/problem/component/Footer";

export default function Home() {
  const rootRef = useRef<HTMLElement | null>(null);

  // useEffect(() => {
  //   const root = rootRef.current;

  //   if (!root) return;

  //   let ctx: gsap.Context | undefined;
  //   let isMounted = true;

  //   async function initializeAnimations() {
  //     const [{ gsap }, { ScrollTrigger }] = await Promise.all([
  //       import("gsap"),
  //       import("gsap/ScrollTrigger"),
  //     ]);

  //     if (!isMounted) return;

  //     gsap.registerPlugin(ScrollTrigger);

  //     ctx = gsap.context(() => {
  //       root.querySelectorAll<HTMLElement>("[data-reveal]").forEach(
  //         (element) => {
  //           gsap.fromTo(
  //             element,
  //             { autoAlpha: 0, y: 32 },
  //             {
  //               autoAlpha: 1,
  //               y: 0,
  //               duration: 1.1,
  //               ease: "expo.out",
  //               scrollTrigger: {
  //                 trigger: element,
  //                 start: "top 88%",
  //               },
  //             }
  //           );
  //         }
  //       );

  //       root.querySelectorAll<HTMLElement>("[data-parallax]").forEach(
  //         (element) => {
  //           const speed = Number(element.dataset.parallax);

  //           gsap.fromTo(
  //             element,
  //             { yPercent: -speed * 100 },
  //             {
  //               yPercent: speed * 100,
  //               ease: "none",
  //               scrollTrigger: {
  //                 trigger: element.parentElement,
  //                 start: "top bottom",
  //                 end: "bottom top",
  //                 scrub: true,
  //               },
  //             }
  //           );
  //         }
  //       );
  //     }, root);

  //     ScrollTrigger.refresh();
  //   }

  //   void initializeAnimations();

  //   return () => {
  //     isMounted = false;
  //     ctx?.revert();
  //   };
  // }, []);

  useEffect(() => {
  const root = rootRef.current;

  if (!root) return;

  const rootElement: HTMLElement = root;
  let ctx: gsap.Context | undefined;
  let isMounted = true;

  async function initializeAnimations() {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]);

    if (!isMounted) return;

    gsap.registerPlugin(ScrollTrigger);

    ctx = gsap.context(() => {
      rootElement.querySelectorAll<HTMLElement>("[data-reveal]").forEach(
        (element) => {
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
        }
      );

      rootElement.querySelectorAll<HTMLElement>("[data-parallax]").forEach(
        (element) => {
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
        }
      );
    }, rootElement);

    ScrollTrigger.refresh();
  }

  void initializeAnimations();

  return () => {
    isMounted = false;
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
      <Footer />
    </main>
  );
}