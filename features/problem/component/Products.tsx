import Link from "next/link";
import { products } from "@/data/siteData";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export default function Products() {
  return (
    <section
      id="products"
      className="relative bg-white bg-[linear-gradient(rgba(10,10,10,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(10,10,10,0.045)_1px,transparent_1px)] bg-[size:96px_96px] px-5 py-20 sm:px-8 lg:px-[72px] lg:py-40"
    >
      <div className="mx-auto flex max-w-1280px flex-col gap-5">

        {/* Section label */}
        <div
          data-reveal
          className="flex items-center gap-3.5 font-mono text-xs tracking-[0.18em] text-[#5E5E5A]"
        >
          <span>[02] PRODUCTS</span>
          <span className="h-px flex-1 bg-[#E6E6E3]" />
        </div>

        {/* Heading */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2
            data-reveal
            className="max-w-3xl font-display text-[clamp(44px,5.6vw,84px)] font-semibold leading-[0.98] tracking-[-0.04em]"
          >
            One platform, six products
          </h2>

          <p
            data-reveal
            className="max-w-[420px] text-[17px] leading-[1.55] text-[#2A2A2A]"
          >
            Named with Treepz, grouped by where the platform runs.
            The same ticketing and payment engine underneath every one.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card
              key={product.slug}
              data-reveal
              className="group gap-0 overflow-hidden rounded-[24px] border border-[#1E1E1E] bg-[#0A0A0A] py-0 text-white shadow-none transition-all duration-700 hover:-translate-y-1.5 hover:border-[#FFC044]/55 hover:shadow-[0_30px_60px_rgba(0,0,0,0.18)]"
            >
              {/* Product media */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#111]">
                <video
                  src={product.vid}
                  poster={product.img}
                  aria-label={product.alt}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="none"
                  className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent" />

                <span className="absolute left-4 top-3.5 font-mono text-[10px] tracking-[0.16em] text-[#FFC044]">
                  {product.n}
                </span>

                <span className="absolute right-4 top-3.5 font-mono text-[10px] tracking-[0.16em] text-[#8A8A86]">
                  {product.group}
                </span>
              </div>

              {/* Product content */}
              <CardContent className="flex flex-1 flex-col gap-2 border-t border-[#1E1E1E] p-[22px] pb-6">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                  {product.name}
                </h3>

                <p className="flex-1 text-[15px] leading-relaxed text-[#B8B8B4]">
                  {product.line}
                </p>

                <Button
                  asChild
                  variant="link"
                  className="flex mt-2.5 h-auto w-fit justify-start gap-2 p-0 text-sm font-semibold text-[#FFC044] hover:text-[#FFD477] hover:no-underline"
                >
                  <Link href={`/book-a-demo?product=${product.slug}`}>
                    Book a demo
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
