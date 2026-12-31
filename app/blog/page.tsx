"use client";

import React, { useState, useEffect, Suspense } from "react";
import { ArrowRight } from "lucide-react";
import Navbar from "@/features/problem/component/Navbar";
import Link from "next/link";
import { ARTICLES } from "@/data/siteData";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

type FilterCategory = "All" | "Blog" | "Newsroom";

const FILTERS: FilterCategory[] = ["All", "Blog", "Newsroom"];

function parseCategoryParam(value: string | null): FilterCategory | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === "all") return "All";
  if (normalized === "blog") return "Blog";
  if (normalized === "newsroom") return "Newsroom";
  return null;
}

function BlogContent(): React.ReactElement {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const categoryFromUrl = parseCategoryParam(searchParams.get("cat"));

  const [activeFilter, setActiveFilter] = useState<FilterCategory>(
    categoryFromUrl ?? "Blog"
  );
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Sync state if the ?cat query parameter changes (e.g., browser navigation or Navbar links)
  useEffect(() => {
    if (categoryFromUrl && categoryFromUrl !== activeFilter) {
      setActiveFilter(categoryFromUrl);
    }
  }, [categoryFromUrl, activeFilter]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (filter: FilterCategory) => {
    setActiveFilter(filter);

    const params = new URLSearchParams(searchParams.toString());
    if (filter === "All") {
      params.delete("cat");
    } else {
      params.set("cat", filter.toLowerCase());
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const featuredArticle = ARTICLES.find((a) => a.featured);

  const matchesCategory = (category: string) =>
    activeFilter === "All" || category.toLowerCase() === activeFilter.toLowerCase();

  const filteredArticles = ARTICLES.filter((article) => {
    if (article.featured) return false;
    return matchesCategory(article.category);
  });

  const showFeatured = Boolean(featuredArticle && matchesCategory(featuredArticle.category));

  return (
    <div className="min-h-screen w-full bg-white text-[#0D0E10] font-sans antialiased overflow-x-hidden selection:bg-[#FFC843] selection:text-[#141414]">
      <Navbar />

      <style>{`
        @keyframes slideUpFade {
          0% {
            opacity: 0;
            transform: translateY(28px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          opacity: 0;
          animation: slideUpFade 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .delay-100 { animation-delay: 0.08s; }
        .delay-200 { animation-delay: 0.16s; }
        .delay-300 { animation-delay: 0.24s; }
        .delay-400 { animation-delay: 0.32s; }
      `}</style>

      <main className="max-w-[1160px] mx-auto px-6 sm:px-8 pt-[120px] pb-24">
        {/* Page Heading */}
        <div className="mb-8 sm:mb-10">
          <p
            className={`text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-3 ${
              isLoaded ? "animate-slide-up delay-100" : "opacity-0"
            }`}
          >
            {activeFilter === "All" ? "Stories" : activeFilter}
          </p>
          <h1
            className={`text-[44px] sm:text-[58px] lg:text-[66px] font-bold tracking-[-0.03em] leading-[1.03] text-[#0D0E10] mb-4 ${
              isLoaded ? "animate-slide-up delay-200" : "opacity-0"
            }`}
          >
            Stories from the road
          </h1>
          <p
            className={`text-[15px] sm:text-[17px] text-[#4E4E4A] max-w-[600px] leading-relaxed ${
              isLoaded ? "animate-slide-up delay-300" : "opacity-0"
            }`}
          >
            Inside the parks, campuses and corridors where Treepz technology runs
            every day.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className={`flex flex-wrap items-center gap-2.5 mb-8 sm:mb-10 ${
            isLoaded ? "animate-slide-up delay-300" : "opacity-0"
          }`}
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#090A0B] text-white shadow-sm"
                    : "bg-white text-[#141414] border border-[#E6E6DF] hover:border-[#0D0E10]/40"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Featured Story Split Card */}
        {showFeatured && featuredArticle && (
          <article
            key={featuredArticle.id}
            className={`group w-full rounded-[22px] lg:h-[400px] overflow-hidden bg-[#090A0B] text-white grid grid-cols-1 lg:grid-cols-2 shadow-[0_12px_32px_rgba(0,0,0,0.08)] mb-12 sm:mb-16 ${
              isLoaded ? "animate-slide-up delay-400" : "opacity-0"
            }`}
          >
            <div className="relative min-h-[260px] sm:min-h-[320px] lg:h-full overflow-hidden bg-[#1B1D20]">
              <img
                src={featuredArticle.imageUrl}
                alt={featuredArticle.title}
                className="w-full h-full object-cover object-center grayscale contrast-110 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E6B94E] mb-4">
                {featuredArticle.eyebrow} &middot;{" "}
                <span className="normal-case tracking-normal text-[#E6B94E]/90">
                  {featuredArticle.date}
                </span>
              </p>

              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.025em] leading-[1.12] text-white mb-4">
                {featuredArticle.title}
              </h2>

              <p className="text-[14px] sm:text-[15px] text-white/70 leading-relaxed mb-6 max-w-[460px]">
                {featuredArticle.excerpt}
              </p>

              <div>
                <Link
                  href={`/blog/${featuredArticle.id}`}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[#FFC843] hover:text-[#FFE08A] transition-colors"
                >
                  <span>{featuredArticle.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => (
              <article
                key={`${activeFilter}-${article.id}`}
                className="animate-slide-up group flex flex-col rounded-2xl overflow-hidden bg-[#F8F8F5] border border-[#ECECE6] hover:border-[#D6D6CE] transition-all duration-200 hover:-translate-y-0.5"
                style={{ animationDelay: `${0.08 + idx * 0.08}s` }}
              >
                <div className="h-[190px] w-full overflow-hidden bg-[#E5E5DF]">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 flex flex-col p-6">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6E6E6A] mb-2.5">
                    {article.eyebrow} &middot;{" "}
                    <span className="normal-case tracking-normal">
                      {article.date}
                    </span>
                  </p>
                  <h3 className="text-[18px] font-bold tracking-[-0.015em] leading-[1.28] text-[#0D0E10] mb-2.5">
                    {article.title}
                  </h3>
                  <p className="text-[13.5px] text-[#555550] leading-relaxed mb-5 flex-1">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/blog/${article.id}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0D0E10] hover:text-[#D99B00] transition-colors"
                  >
                    <span>{article.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          !showFeatured && (
            <p className="text-[15px] text-[#555550]">
              No stories found for &ldquo;{activeFilter}&rdquo;.
            </p>
          )
        )}
      </main>
    </div>
  );
}

export default function App(): React.ReactElement {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-white" />}>
      <BlogContent />
    </Suspense>
  );
}