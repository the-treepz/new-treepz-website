"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { companyLinks, products, socialLinks } from "@/lib/site";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-[#1a1a1a] bg-[#0a0a0a] px-[clamp(20px,5vw,72px)] pb-10 pt-[72px] text-white">
         <div className="grid grid-cols-4 gap-2">
        <div className="grid grid-cols-1 gap-2">
          <img
            src="/assets/site/logo-white.png"
            alt="Treepz"
            width={120}
            height={28}
            className="h-7 w-auto self-start"
          />

          <p className="m-0 max-w-[340px] text-[15px] leading-[1.5] text-[#b8b8b4]">
            Treepz builds the technology that powers ground transportation.
          </p>

          <a
            className="text-[15px] hover:text-[#ffc044]"
            href="mailto:marketing@treepz.com"
          >
            marketing@treepz.com
          </a>
        </div>

        <div className="grid grid-cols-1 gap-2">
          <span className="mb-1 font-[var(--mono)] text-[11px] tracking-[0.16em] text-[#8a8a86]">
            PRODUCTS
          </span>

          {products.map((product,index) => (<div  key={index}>
            <Link
              key={product.slug}
              className="text-[#d8d8d4] hover:text-[#ffc044]"
              href={`/book-a-demo?product=${encodeURIComponent(product.slug)}`}
            >
              {product.name}
            </Link>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-2">
          <div className="mb-1 font-[var(--mono)] text-[11px] tracking-[0.16em] text-[#8a8a86]">
            COMPANY
          </div>
          {companyLinks.map((item) => (<div 
              key={item.name}
          
          >
            <Link
              href={item.href}
              className="text-[#d8d8d4] hover:text-[#ffc044]"
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
            >
              {item.name}
            </Link>
            </div>
          ))}
          <div >
          <Link
            className="text-[#d8d8d4] hover:text-[#ffc044]"
            href="/problem-we-solve"
          >
            The problem we solve
          </Link>
        </div>
        <div >
          <a
            className="text-[#d8d8d4] hover:text-[#ffc044]"
            href="mailto:marketing@treepz.com"
          >
            Contact
          </a>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-2">
          <div className="mb-1 mt-1.5 font-[var(--mono)] text-[11px] tracking-[0.16em] text-[#8a8a86]">
            SOCIAL
          </div>

          {socialLinks.map((item) => (<div
              key={item.name}
          >
            <a
              className="text-[#d8d8d4] hover:text-[#ffc044]"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.name}
            </a>
            </div>
          ))}
        </div>
        </div>
      <div className="mx-auto mt-14 flex max-w-[1280px] flex-wrap justify-between gap-4 border-t border-[#1a1a1a] pt-6 font-[var(--mono)] text-[11px] tracking-[0.12em] text-[#8a8a86]">
        <span>©{currentYear ?? ""} TREEPZ</span>

        <span className="rounded-full border border-[#2a2a2a] px-2.5 py-1">
          PREVIEW BUILD
        </span>
      </div>
    </footer>
  );
}