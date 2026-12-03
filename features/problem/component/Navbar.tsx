"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { companyLinks, products } from "@/lib/site";
import Image from "next/image";

type Theme = "dark" | "light";
type Menu = "products" | "company" | null;

export default function Navbar() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [hidden, setHidden] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<Menu>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 999px)");
    const apply = () => {
      setMobile(mq.matches);
      if (!mq.matches) setMobileOpen(false);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    let nextHidden = false;
    let frame = 0;

    const read = () => {
      const y = window.scrollY;
      const menuOpen = open !== null || mobileOpen;
      if (menuOpen) nextHidden = false;
      else if (y > lastY + 4 && y > 240) nextHidden = true;
      else if (y < lastY - 4) nextHidden = false;
      lastY = y;
      setHidden(nextHidden);

      const sections = document.querySelectorAll<HTMLElement>("[data-theme]");
      let nextTheme: Theme = "dark";
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 40 && rect.bottom > 40) {
          nextTheme = section.dataset.theme === "light" ? "light" : "dark";
          break;
        }
      }
      setTheme(nextTheme);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        read();
      });
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [open, mobileOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const clearClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  const scheduleClose = () => {
    clearClose();
    closeTimer.current = window.setTimeout(() => setOpen(null), 220);
  };

  const showMenu = (menu: Menu) => {
    clearClose();
    setOpen(menu);
  };

  const logo = theme === "dark" ? "/assets/site/logo-white.png" : "/assets/site/logo-full.png";
  const navTheme =
    theme === "dark"
      ? "border-[rgba(255,255,255,0.14)] bg-[rgba(18,18,18,0.5)] text-white"
      : "border-[rgba(10,10,10,0.1)] bg-[rgba(255,255,255,0.78)] text-[#0a0a0a]";

  return (
    <>
      <header
        className={`pointer-events-none fixed left-0 right-0 top-4 z-50 flex justify-center px-4 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${hidden ? "-translate-y-[120px]" : "translate-y-0"
          }`}
      >
        <nav
          className={`pointer-events-auto relative flex w-full max-w-[1100px] items-center justify-between gap-6 rounded-full border px-2 py-2 pl-[22px] backdrop-blur-[20px] [backdrop-filter:blur(20px)_saturate(140%)] [transition:background_0.6s,color_0.6s,border-color_0.6s] ${navTheme}`}
          aria-label="Primary"
          onMouseEnter={clearClose}
          onMouseLeave={scheduleClose}
        >
          <Link
            href="/"
            className="flex items-center text-inherit"
            aria-label="Treepz home"
          >
            <Image
              src={logo}
              alt="Treepz"
              width={120}
              height={22}
              priority
              className="block h-[22px] w-auto"
            />
          </Link>

          {!mobile && (
            <>
              <div className="flex items-center gap-6 text-sm font-medium">
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent px-0 py-1.5 text-inherit hover:text-[#ffc044]"
                  aria-expanded={open === "products"}
                  onMouseEnter={() => showMenu("products")}
                  onClick={() => showMenu("products")}
                >
                  Products <span className="text-[10px] opacity-70">▾</span>
                </button>
                <Link className="px-0 py-1.5 hover:text-[#ffc044]" href="/#who" onMouseEnter={() => setOpen(null)}>
                  Who it&apos;s for
                </Link>
                <Link
                  className="px-0 py-1.5 hover:text-[#ffc044]"
                  href="/problem-we-solve"
                  onMouseEnter={() => setOpen(null)}
                >
                  The problem we solve
                </Link>
                <button
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent px-0 py-1.5 text-inherit hover:text-[#ffc044]"
                  aria-expanded={open === "company"}
                  onMouseEnter={() => showMenu("company")}
                  onClick={() => showMenu("company")}
                >
                  Company <span className="text-[10px] opacity-70">▾</span>
                </button>
              </div>
              <Link
                href="/book-a-demo"
                className="rounded-full bg-[#ffc044] px-[18px] py-2.5 text-sm font-semibold text-[#0a0a0a] whitespace-nowrap transition-colors hover:bg-[#ffcf6b]"
              >
                Book a demo
              </Link>
            </>
          )}

          {mobile && (
            <div className="flex items-center gap-2">
              <Link
                href="/book-a-demo"
                className="rounded-full bg-[#ffc044] px-4 py-2.5 text-sm font-semibold text-[#0a0a0a] whitespace-nowrap transition-colors hover:bg-[#ffcf6b]"
              >
                Book a demo
              </Link>
              <button
                type="button"
                className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full border bg-transparent text-lg text-inherit ${theme === "dark"
                  ? "border-[rgba(255,255,255,0.14)]"
                  : "border-[rgba(10,10,10,0.1)]"
                  }`}
                aria-label="Menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                ≡
              </button>
            </div>
          )}

          {open === "products" && !mobile && (
            <div
              className="absolute left-0 right-0 top-full pt-3"
              onMouseEnter={clearClose}
              onMouseLeave={scheduleClose}
            >
              <div className="grid grid-cols-3 gap-1.5 rounded-3xl border border-white/10 bg-[rgba(14,14,14,0.9)] p-4 text-white shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-3xl">
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/book-a-demo?product=${product.slug}`}
                    className="flex flex-col gap-1.5 rounded-[14px] border border-transparent p-4 text-white transition-colors duration-500 hover:border-[rgba(255,192,68,0.35)] hover:bg-white/5"
                    onClick={() => setOpen(null)}
                  >
                    <span className="font-[var(--mono)] text-[11px] tracking-[0.14em] text-[#ffc044]">
                      {product.n} · {product.group}
                    </span>
                    <span className="font-[var(--sans)] text-[17px] font-semibold tracking-[-0.01em]">
                      {product.name}
                    </span>
                    <span className="text-[13px] leading-[1.45] text-[#b8b8b4]">{product.line}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {open === "company" && !mobile && (
            <div
              className="absolute right-[120px] top-full w-[min(560px,100%)] pt-3"
              onMouseEnter={clearClose}
              onMouseLeave={scheduleClose}
            >
              <div className="grid grid-cols-2 gap-1.5 rounded-3xl border border-white/10 bg-[rgba(14,14,14,0.9)] p-4 text-white shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-3xl">
                {companyLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex flex-col gap-1 rounded-[14px] border border-transparent p-4 text-white transition-colors duration-500 hover:border-[rgba(255,192,68,0.35)] hover:bg-white/5"
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={() => setOpen(null)}
                  >
                    <span className="font-[var(--sans)] text-[17px] font-semibold">{item.name}</span>
                    <span className="text-[13px] leading-[1.45] text-[#b8b8b4]">{item.line}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col gap-1.5 overflow-auto bg-[#0a0a0a] p-6 text-white" role="dialog" aria-label="Menu">
          <div className="mb-5 flex items-center justify-between">
            <Image
              src="/assets/site/logo-white.png"
              alt="Treepz"
              width={120}
              height={22}
              className="h-[22px] w-auto"
            />
            <button
              type="button"
              className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[#2a2a2a] bg-transparent text-lg text-white"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              ✕
            </button>
          </div>
          <span className="font-[var(--mono)] text-[11px] tracking-[0.16em] text-[#ffc044]">PRODUCTS</span>
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/book-a-demo?product=${product.slug}`}
              className="border-b border-[#1e1e1e] py-2.5 font-[var(--sans)] text-xl font-medium text-white hover:text-[#ffc044]"
              onClick={() => setMobileOpen(false)}
            >
              {product.name}
            </Link>
          ))}
          <span className="mt-5 font-[var(--mono)] text-[11px] tracking-[0.16em] text-[#ffc044]">COMPANY</span>
          {companyLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="border-b border-[#1e1e1e] py-2.5 font-[var(--sans)] text-xl font-medium text-white hover:text-[#ffc044]"
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/#who"
            className="mt-5 py-2.5 font-[var(--sans)] text-xl font-medium text-white hover:text-[#ffc044]"
            onClick={() => setMobileOpen(false)}
          >
            Who it&apos;s for
          </Link>
          <Link
            href="/problem-we-solve"
            className="py-2.5 font-[var(--sans)] text-xl font-medium text-white hover:text-[#ffc044]"
            onClick={() => setMobileOpen(false)}
          >
            The problem we solve
          </Link>
        </div>
      )}
    </>
  );
}
