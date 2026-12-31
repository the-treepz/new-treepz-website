'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navbar from '@/features/problem/component/Navbar';
import Link from 'next/link';
import { ARTICLES } from '@/data/siteData';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { Article } from '@/lib/types';

function BlogDetailContent(): React.ReactElement {
const { id } = useParams<{ id: string }>();
  const articles = ARTICLES as Article[];
  const selectedArticle: Article | undefined = articles.find((a) => String(a.id) === String(id));

  if (!selectedArticle) {
    return (
      <main className="max-w-[920px] mx-auto px-6 sm:px-8 pt-[120px] pb-24">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5E5E59] hover:text-[#0D0E10] transition-colors mb-7"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All posts </span>
        </Link>
        <p className="text-[16px] text-[#3E3E3A]">Article not found.</p>
      </main>
    );
  }

  return (
    <main className="max-w-[920px] mx-auto px-6 sm:px-8 pt-[120px] pb-24">
      {/* Back Link */}
      <Link
        href="/blog"
        className="animate-slide-up inline-flex items-center gap-2 text-[13px] font-medium text-[#5E5E59] hover:text-[#0D0E10] transition-colors mb-7 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>All posts</span>
      </Link>

      {/* Meta Eyebrow */}
      <p className="animate-slide-up delay-100 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-4">
        {selectedArticle.category === 'Newsroom' ? 'NEWSROOM' : 'STORY'} &middot;{' '}
        <span className="normal-case tracking-normal font-medium">
          {selectedArticle.date}
        </span>
      </p>

      {/* Article Headline */}
      <h1 className="animate-slide-up delay-200 text-[38px] sm:text-[54px] lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.04] text-[#0D0E10] mb-5">
        {selectedArticle.title}
      </h1>

      {/* Article Subtitle / Excerpt */}
      <p className="animate-slide-up delay-300 text-[16px] sm:text-[18px] text-[#3E3E3A] leading-relaxed max-w-[740px] mb-10">
        {selectedArticle?.excerpt}
      </p>

      {/* Hero Grayscale Image */}
      <div className="animate-slide-up delay-400 w-full rounded-[22px] overflow-hidden bg-[#1B1D20] mb-12 shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
        <img
          src={selectedArticle?.imageUrl}
          alt={selectedArticle?.title}
          className="w-full max-h-[540px] object-cover object-top grayscale contrast-110"
        />
      </div>

      {/* Article Body */}
      <article className="animate-slide-up delay-400 max-w-[680px] space-y-6 text-[16px] sm:text-[17px] leading-[1.75] text-[#2A2A27]">
        {selectedArticle?.content?.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        {/* Where we are now section */}
        <div className="pt-6 space-y-5">
            {selectedArticle.more?.map((item)=>{
            return <div className="space-y-3">
                {item.caption &&<h4><strong>{item.caption}</strong></h4>}
                {item.content &&<div >{item.content}</div>}
                {item.highlight &&<div className='border-s-amber-500 border-s-2 px-4 py-2'><strong>{item.highlight}</strong></div>}
            </div>
            })}
          {/* External Coverage Callout */}
          {selectedArticle?.external &&<div className="pt-3">
            <a
              href={selectedArticle?.external?.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full flex items-center justify-between gap-4 px-5 py-4 rounded-xl bg-[#F4F0E4] hover:bg-[#EDE7D6] transition-colors text-[14px] text-[#9D7614]"
            >
              <div dangerouslySetInnerHTML={{__html:selectedArticle.external.text!}} ></div>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-[#9D7614] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>}
        </div>
      </article>

      {/* Keep Reading Section */}
      <section className="animate-slide-up delay-400 mt-16 pt-10 border-t border-[#EAEAE4]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-5">
          Keep Reading
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {articles.filter((item)=>String(item.id) !== String(id)).map((item) => (
            <Link
              key={item.id}
              href={"/blog/"+item.id}
              className="text-left p-5 sm:p-6 rounded-2xl bg-[#F4F4F1] hover:bg-[#ECECE7] border border-transparent hover:border-[#DCDCD4] transition-all duration-200 cursor-pointer flex flex-col justify-start"
            >
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6E6E6A] mb-2.5">
                {item.category === 'Newsroom' ? 'NEWSROOM' : 'STORY'} &middot;{' '}
                <span className="normal-case tracking-normal font-medium">
                  {item.date}
                </span>
              </p>
              <h3 className="text-[16px] sm:text-[17px] font-bold tracking-[-0.015em] leading-[1.3] text-[#0D0E10]">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function BlogDetailPage(): React.ReactElement {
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
      <Suspense
        fallback={
          <main className="max-w-[920px] mx-auto px-6 sm:px-8 pt-[120px] pb-24 text-[#6E6E6A]">
            Loading article...
          </main>
        }
      >
        <BlogDetailContent />
      </Suspense>
    </div>
  );
}