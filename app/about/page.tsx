"use client"
import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Navbar from '@/features/problem/component/Navbar';
import Link from 'next/link';

interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
}

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

interface HubItem {
  country: string;
  cities: string;
  description: string;
}

interface ValueItem {
  title: string;
  description: string;
}

interface FounderItem {
  initials: string;
  name: string;
  role: string;
  bio: string;
}

const STATS: StatItem[] = [
  { id: 'journeys', target: 6, suffix: 'M+', label: 'customer journeys facilitated' },
  { id: 'cities', target: 25, suffix: '', label: 'cities' },
  { id: 'countries', target: 6, suffix: '', label: 'countries' },
  { id: 'continents', target: 4, suffix: '', label: 'continents' },
];

const TIMELINE: TimelineItem[] = [
  {
    year: '2019',
    title: 'Founded in Lagos as Plentywaka',
    description:
      'A simple way to book bus seats across Lagos, founded by Onyeka Akumah.',
  },
  {
    year: '2021',
    title: 'Plentywaka becomes Treepz',
    description:
      'Rebranded in September, raised a $2.8M seed round, and expanded by acquiring mobility startups in Ghana and Uganda.',
  },
  {
    year: '2023',
    title: 'Into Kenya, and a stronger platform',
    description:
      'Expanded into Kenya, launched Treepz Care insurance with Octamile, added new board members, and moved 1.2 million passengers.',
  },
  {
    year: '2025',
    title: 'North American headquarters',
    description:
      'Launched Treepz Canada, with the University of Toronto–supported African Impact Initiative as the first client.',
  },
  {
    year: '2026',
    title: 'TMO goes live at CMS T&M',
    description:
      'Our technology now runs ticketing, cashless fares and trip records on the CMS–Ajah corridor in Lagos.',
  },
];

const HUBS: HubItem[] = [
  {
    country: 'Nigeria',
    cities: 'Lagos · Abuja',
    description:
      'Where it all began in 2019, and home to TMO at CMS T&M.',
  },
  {
    country: 'Ghana',
    cities: 'Accra',
    description: 'City-to-city travel and corporate rentals.',
  },
  {
    country: 'Kenya',
    cities: 'Nairobi',
    description: 'Serving East Africa’s largest tech hub.',
  },
  {
    country: 'Uganda',
    cities: 'Kampala',
    description: 'Corporate mobility across the capital.',
  },
  {
    country: 'Canada',
    cities: 'Toronto',
    description:
      'Global headquarters, supporting North American corporate travel.',
  },
];

const VALUES: ValueItem[] = [
  {
    title: 'Humility',
    description:
      'We never underestimate the value of each person, and treat everyone with respect.',
  },
  {
    title: 'Speed',
    description:
      'We build and ship quickly, and respond to our clients fast.',
  },
  {
    title: 'Have fun',
    description: 'Enjoying the work keeps us flexible and creative.',
  },
  {
    title: 'Excellence',
    description: 'A habit, not a slogan — half measures don’t belong here.',
  },
  {
    title: 'Hunger',
    description: 'Today’s wins are the starting point for tomorrow’s.',
  },
  {
    title: 'Integrity',
    description:
      'Honest, reliable and trustworthy, beyond just compliance.',
  },
  {
    title: 'People-smart',
    description:
      'We keep working on our relationships with customers and colleagues.',
  },
];

const FOUNDERS: FounderItem[] = [
  {
    initials: 'OA',
    name: 'Onyeka Akumah',
    role: 'CO-FOUNDER & CEO',
    bio: 'Leads Treepz across six countries. Previously founded several African technology companies.',
  },
  {
    initials: 'JE',
    name: 'Johnny Enagwolor',
    role: 'CO-FOUNDER & PRESIDENT',
    bio: 'Co-founder, leading the company’s growth and partnerships.',
  },
  {
    initials: 'JS',
    name: 'John Shaibu',
    role: 'CO-FOUNDER & SVP',
    bio: 'Co-founder, focused on operations and building the platform.',
  },
];

const INVESTORS: string[] = [
  'SOSV',
  'Techstars',
  'Goodwater Capital',
  'GIIG Africa Fund',
  'BKR Capital',
  'Unpopular Ventures',
  'MoAngels',
  'Roselake VC',
];

export default function AboutUsPage(): React.ReactElement {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  // Trigger mount animations
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 60);
    return () => clearTimeout(timer);
  }, []);

  // Smooth count-up animation for the bottom stats
  useEffect(() => {
    if (!isLoaded) return;

    const duration = 1400; // ms
    const startTime = performance.now();
    let frameId: number;

    const animateCounters = (now: number): void => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(STATS.map((stat) => Math.round(stat.target * eased)));

      if (progress < 1) {
        frameId = requestAnimationFrame(animateCounters);
      }
    };

    const delayTimer = setTimeout(() => {
      frameId = requestAnimationFrame(animateCounters);
    }, 350);

    return () => {
      clearTimeout(delayTimer);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [isLoaded]);

  return (
    <div className="min-h-screen w-full bg-[#090A0B] text-white font-sans antialiased overflow-x-hidden selection:bg-[#FFC843] selection:text-[#141414]">
     <Navbar />
      {/* Custom Keyframes for Smooth Slide-Up & Fade Animations */}
      <style>{`
        @keyframes slideUpFade {
          0% {
            opacity: 0;
            transform: translateY(34px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes navDrop {
          0% {
            opacity: 0;
            transform: translateY(-16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-nav-drop {
          animation: navDrop 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-up {
          opacity: 0;
          animation: slideUpFade 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.42s; }
        .delay-500 { animation-delay: 0.55s; }
      `}</style>

      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full min-h-screen flex flex-col justify-between">
        {/* Background Photography with subtle zoom-out effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=85"
            alt="Treepz community and team"
            className={`w-full h-full object-cover object-center transition-transform duration-[1800ms] ease-out ${
              isLoaded ? 'scale-100 opacity-50' : 'scale-105 opacity-25'
            }`}
          />
          {/* Deep dark blue/charcoal atmospheric gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C1015]/80 via-[#0C141E]/55 to-[#090A0B]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B]/85 via-[#090A0B]/40 to-transparent" />
        </div>


        {/* Main Hero Copy */}
        <main className="relative z-20 flex-1 flex flex-col justify-center max-w-[1160px] w-full mx-auto px-6 sm:px-8 pt-16 pb-12 sm:pt-20 sm:pb-16">
          <div className="max-w-[820px]">
            <p
              className={`text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#E6B94E] mb-4 sm:mb-5 ${
                isLoaded ? 'animate-slide-up delay-100' : 'opacity-0'
              }`}
            >
              About Treepz
            </p>

            <h1
              className={`text-[40px] sm:text-[58px] lg:text-[74px] font-bold tracking-[-0.03em] leading-[1.03] text-white mb-6 sm:mb-7 ${
                isLoaded ? 'animate-slide-up delay-200' : 'opacity-0'
              }`}
            >
              We started in Lagos.
              <br />
              Now we move people
              <br />
              on four continents.
            </h1>

            <p
              className={`text-[15px] sm:text-[17px] leading-[1.6] text-white/75 max-w-[540px] font-normal ${
                isLoaded ? 'animate-slide-up delay-300' : 'opacity-0'
              }`}
            >
              Treepz (pronounced &ldquo;trips&rdquo;) builds the technology that
              runs ground transportation &mdash; for parks, campuses, schools,
              companies and the people who ride with them.
            </p>
          </div>
        </main>

        {/* Bottom Stats Bar */}
        <div className="relative z-20 max-w-[1160px] w-full mx-auto px-4 sm:px-8 pb-10 sm:pb-14">
          <div
            className={`w-full rounded-2xl border border-white/10 bg-[#0D0E10]/90 backdrop-blur-md overflow-hidden grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-white/10 ${
              isLoaded ? 'animate-slide-up delay-500' : 'opacity-0'
            }`}
          >
            {STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className="px-6 sm:px-8 py-6 sm:py-8 transition-colors hover:bg-white/[0.025]"
              >
                <p className="text-[36px] sm:text-[44px] font-bold tracking-[-0.025em] text-[#FFC843] leading-none mb-2">
                  {counts[idx]}
                  {stat.suffix}
                </p>
                <p className="text-[12px] sm:text-[13px] text-white/65 font-normal">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION SECTION ================= */}
      <section className="w-full bg-white text-[#141414] py-20 sm:py-28 px-6 sm:px-8">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Our Mission */}
          <div className="animate-slide-up delay-100">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-4">
              Our Mission
            </p>
            <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0D0E10]">
              To remove every friction between people and the places they need
              to be.
            </h2>
          </div>

          {/* Our Vision */}
          <div className="animate-slide-up delay-200">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-4">
              Our Vision
            </p>
            <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0D0E10]">
              To be Africa&rsquo;s most trusted mobility platform, connecting
              people and companies to the world with effortless simplicity.
            </h2>
          </div>
        </div>
      </section>

      {/* ================= OUR STORY SECTION ================= */}
      <section className="w-full bg-[#F8F8F5] text-[#141414] py-20 sm:py-28 px-6 sm:px-8 border-t border-[#ECECE6]">
        <div className="max-w-[1160px] mx-auto">
          <div className="animate-slide-up delay-100 mb-12 sm:mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-3">
              Our Story
            </p>
            <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0D0E10]">
              The road so far
            </h2>
          </div>

          {/* Timeline List */}
          <div className="border-t border-[#E6E6DF]">
            {TIMELINE.map((item, idx) => (
              <div
                key={item.year}
                className="animate-slide-up grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 sm:gap-8 py-8 border-b border-[#E6E6DF] items-baseline transition-colors hover:bg-black/[0.015]"
                style={{ animationDelay: `${0.15 + idx * 0.08}s` }}
              >
                <div className="text-[22px] sm:text-[24px] font-bold tracking-[-0.02em] text-[#0D0E10]">
                  {item.year}
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-[#0D0E10] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-[#555550] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHERE WE OPERATE SECTION ================= */}
      <section className="w-full bg-white text-[#141414] py-20 sm:py-28 px-6 sm:px-8">
        <div className="max-w-[1160px] mx-auto">
          <div className="animate-slide-up delay-100 max-w-[780px] mb-12 sm:mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-3">
              Where We Operate
            </p>
            <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#0D0E10] mb-4">
              25 cities. 6 countries. 4 continents.
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#555550] leading-relaxed">
              Our main hubs, from our first city to our global headquarters.
            </p>
          </div>

          {/* Hub Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {HUBS.map((hub, idx) => (
              <div
                key={hub.country}
                className="animate-slide-up rounded-2xl bg-[#F4F4F1] p-6 sm:p-7 border border-transparent hover:border-[#E2E2DA] transition-all duration-200 hover:-translate-y-0.5"
                style={{ animationDelay: `${0.12 + idx * 0.07}s` }}
              >
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6E6E6A] mb-2">
                  {hub.country}
                </p>
                <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#0D0E10] mb-2">
                  {hub.cities}
                </h3>
                <p className="text-[13.5px] text-[#555550] leading-relaxed">
                  {hub.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OUR VALUES SECTION ================= */}
      <section className="w-full bg-[#090A0B] text-white py-20 sm:py-28 px-6 sm:px-8">
        <div className="max-w-[1160px] mx-auto">
          <div className="animate-slide-up delay-100 mb-12 sm:mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6B94E] mb-3">
              Our Values
            </p>
            <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] text-white">
              How we work
            </h2>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="animate-slide-up rounded-2xl bg-[#111214] p-6 sm:p-7 border border-white/[0.06] hover:border-white/[0.15] hover:bg-[#15171A] transition-all duration-200 hover:-translate-y-0.5"
                style={{ animationDelay: `${0.12 + idx * 0.06}s` }}
              >
                <h3 className="text-[18px] font-bold tracking-[-0.015em] text-white mb-2.5">
                  {value.title}
                </h3>
                <p className="text-[13.5px] text-white/60 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LEADERSHIP / FOUNDERS SECTION ================= */}
      <section className="w-full bg-white text-[#141414] py-20 sm:py-28 px-6 sm:px-8">
        <div className="max-w-[1160px] mx-auto">
          <div className="animate-slide-up delay-100 mb-10 sm:mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-3">
              Leadership
            </p>
            <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0D0E10]">
              The founders
            </h2>
          </div>

          {/* Founders Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14 sm:mb-16">
            {FOUNDERS.map((founder, idx) => (
              <div
                key={founder.name}
                className="animate-slide-up rounded-2xl bg-[#F4F4F1] p-6 sm:p-7 border border-transparent hover:border-[#E2E2DA] transition-all duration-200 hover:-translate-y-0.5"
                style={{ animationDelay: `${0.12 + idx * 0.08}s` }}
              >
                <div className="w-12 h-12 rounded-full bg-[#0D0E10] text-[#FFC843] flex items-center justify-center text-[15px] font-bold tracking-tight mb-6">
                  {founder.initials}
                </div>
                <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[#0D0E10] mb-1">
                  {founder.name}
                </h3>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#6E6E6A] mb-3">
                  {founder.role}
                </p>
                <p className="text-[13.5px] text-[#454540] leading-relaxed">
                  {founder.bio}
                </p>
              </div>
            ))}
          </div>

          {/* Backed By Investors */}
          <div className="animate-slide-up delay-300">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6E6E6A] mb-4">
              Backed By
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {INVESTORS.map((investor) => (
                <span
                  key={investor}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-[#E6E6DF] text-[13px] font-semibold text-[#141414] hover:border-[#141414]/40 transition-colors"
                >
                  {investor}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CAREERS CTA SECTION ================= */}
      <section className="w-full bg-[#FFC843] text-[#0D0E10] py-20 sm:py-28 px-6 sm:px-8">
        <div className="max-w-[1160px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="animate-slide-up delay-100 max-w-[540px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0D0E10]/80 mb-4">
              Careers
            </p>
            <h2 className="text-[42px] sm:text-[54px] lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.02] text-[#0D0E10]">
              Help us move the
              <br />
              people who move
              <br />
              people.
            </h2>
          </div>

          <div className="animate-slide-up delay-200 flex flex-wrap items-center gap-3">
            <Link
              href="/blog?cat=newsroom"
              className="px-6 py-3.5 rounded-full bg-transparent border border-[#090A0B]/25 hover:border-[#090A0B] active:scale-[0.98] text-[#090A0B] text-[13.5px] font-semibold transition-all"
            >
              Read the newsroom
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="w-full bg-[#090A0B] text-white/60 py-7 px-6 sm:px-8">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-medium uppercase tracking-[0.12em]">
          <p>&copy; 2026 TREEPZ</p>
          <a
            href="mailto:marketing@treepz.com"
            className="text-white/80 hover:text-[#FFC843] transition-colors"
          >
            MARKETING@TREEPZ.COM
          </a>
        </div>
      </footer>
    </div>
  );
}