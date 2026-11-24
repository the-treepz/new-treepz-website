"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { companyLinks, products } from "@/lib/site";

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

  return (
    <>
      <header className={`site-header${hidden ? " is-hidden" : ""}`}>
        <nav
          className={`nav-pill ${theme === "dark" ? "is-dark" : "is-light"}`}
          aria-label="Primary"
          onMouseEnter={clearClose}
          onMouseLeave={scheduleClose}
        >
          <Link href="/" className="nav-logo" aria-label="Treepz home">
            <img src={logo} alt="Treepz" />
          </Link>

          {!mobile && (
            <>
              <div className="nav-links">
                <button
                  type="button"
                  className="nav-menu-btn"
                  aria-expanded={open === "products"}
                  onMouseEnter={() => showMenu("products")}
                  onClick={() => showMenu("products")}
                >
                  Products <span className="nav-caret">▾</span>
                </button>
                <Link href="/#who" onMouseEnter={() => setOpen(null)}>
                  Who it&apos;s for
                </Link>
                <Link href="/problem-we-solve" onMouseEnter={() => setOpen(null)}>
                  The problem we solve
                </Link>
                <button
                  type="button"
                  className="nav-menu-btn"
                  aria-expanded={open === "company"}
                  onMouseEnter={() => showMenu("company")}
                  onClick={() => showMenu("company")}
                >
                  Company <span className="nav-caret">▾</span>
                </button>
              </div>
              <Link href="/book-a-demo" className="nav-cta nav-cta-desktop">
                Book a demo
              </Link>
            </>
          )}

          {mobile && (
            <div className="nav-mobile-actions">
              <Link href="/book-a-demo" className="nav-cta">
                Book a demo
              </Link>
              <button
                type="button"
                className="nav-icon-btn"
                aria-label="Menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                ≡
              </button>
            </div>
          )}

          {open === "products" && !mobile && (
            <div className="nav-dropdown products" onMouseEnter={clearClose} onMouseLeave={scheduleClose}>
              <div className="nav-panel">
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    href={`/book-a-demo?product=${product.slug}`}
                    className="nav-card"
                    onClick={() => setOpen(null)}
                  >
                    <span className="nav-card-kicker">
                      {product.n} · {product.group}
                    </span>
                    <span className="nav-card-title">{product.name}</span>
                    <span className="nav-card-line">{product.line}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {open === "company" && !mobile && (
            <div className="nav-dropdown company" onMouseEnter={clearClose} onMouseLeave={scheduleClose}>
              <div className="nav-panel">
                {companyLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="nav-card"
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    onClick={() => setOpen(null)}
                  >
                    <span className="nav-card-title">{item.name}</span>
                    <span className="nav-card-line">{item.line}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {mobileOpen && (
        <div className="nav-mobile" role="dialog" aria-label="Menu">
          <div className="nav-mobile-top">
            <img src="/assets/site/logo-white.png" alt="Treepz" />
            <button type="button" className="nav-icon-btn" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
              ✕
            </button>
          </div>
          <span className="nav-mobile-label">PRODUCTS</span>
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/book-a-demo?product=${product.slug}`}
              className="nav-mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {product.name}
            </Link>
          ))}
          <span className="nav-mobile-label">COMPANY</span>
          {companyLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="nav-mobile-link"
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/#who" className="nav-mobile-link" style={{ marginTop: 20 }} onClick={() => setMobileOpen(false)}>
            Who it&apos;s for
          </Link>
          <Link href="/problem-we-solve" className="nav-mobile-link" onClick={() => setMobileOpen(false)}>
            The problem we solve
          </Link>
        </div>
      )}
    </>
  );
}
