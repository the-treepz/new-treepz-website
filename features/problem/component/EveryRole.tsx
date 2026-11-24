
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const roles = [
  {
    number: "01",
    title: "CEO",
    subtitle: "Moving your whole workforce",
    description:
      "Book staff transportation for every employee, with one clear bill and a record of every trip.",
    cta: "Book staff buses",
    href: "/book-a-demo?product=staff",
    accent: "yellow",
  },
  {
    number: "02",
    title: "HR Manager",
    subtitle: "Planning for your teams",
    description:
      "Plan a team trip or retreat, or set up daily staff buses — routes, seats and headcounts handled.",
    cta: "Plan team transport",
    href: "/book-a-demo?product=staff",
    accent: "yellow",
  },
  {
    number: "03",
    title: "School Principal",
    subtitle: "Getting students there safely",
    description:
      "Book a school bus service or an excursion, with trip records the school and parents can see.",
    cta: "Book school buses",
    href: "/book-a-demo?product=school",
    accent: "yellow",
  },
  {
    number: "04",
    title: "Operators",
    subtitle: "Running parks and fleets",
    description:
      "See every trip, every fare and every bus, in one place.",
    cta: "See the park system",
    href: "/book-a-demo?product=parks",
    accent: "blue",
  },
  {
    number: "05",
    title: "Drivers",
    subtitle: "On the road every day",
    description:
      "Know your schedule, your route, and exactly what you earned.",
    cta: "How drivers use it",
    href: "/book-a-demo?product=parks",
    accent: "blue",
  },
  {
    number: "06",
    title: "Riders",
    subtitle: "Commuting daily",
    description:
      "Schedule a ride, pay cashless, and earn points toward free rides.",
    cta: "Ride with Treepz",
    href: "/book-a-demo?product=rideshare",
    accent: "blue",
  },
  {
    number: "07",
    title: "Finance",
    subtitle: "Keeping the books",
    description:
      "Every trip recorded, so the books — and the financiers — can trust the numbers.",
    cta: "See the records",
    href: "/book-a-demo?product=parks",
    accent: "blue",
  },
];

const EveryRole = () => {
  return (
    <section
      id="who"
      data-theme="dark"
      className="relative overflow-hidden bg-[#0A0A0A] py-24 text-white sm:py-32 lg:py-40"
    >
      {/* Section heading */}
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-5 sm:px-10 lg:px-[5vw]">
        <div className="flex items-center gap-3.5 font-mono">
          <span className="shrink-0 text-xs tracking-[0.18em] text-[#FFC044]">
            [01] BUILT FOR EVERY ROLE
          </span>

          <span className="h-px flex-1 bg-[#2A2A2A]" />
        </div>

        <h2 className="mb-5 max-w-[1000px] font-display text-[clamp(40px,5.6vw,84px)] font-semibold leading-[0.98] tracking-[-0.04em]">
          One platform, everyone covered
        </h2>
      </div>

      {/* Horizontally scrollable cards */}
      <div className="mx-auto max-w-[1280px] pl-5 sm:pl-10 lg:pl-[5vw]">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pr-5 scrollbar-thin scrollbar-thumb-white/20 sm:pr-10 lg:pr-[5vw]">
          {roles.map((role, index) => {
            const isYellow = role.accent === "yellow";

            return (
              <Card
                key={role.number}
                className={`group flex min-h-[340px] w-[280px] shrink-0 snap-start flex-col rounded-[24px] p-0 text-white transition-all duration-700 ease-out hover:-translate-y-1.5 hover:border-[#FFC044] sm:w-[320px] ${
                  isYellow
                    ? "border-[#FFC044]/35 bg-[#161616]"
                    : "border-white/10 bg-white/[0.04]"
                }`}
                style={{
                  transitionDelay: `${index * 50}ms`,
                }}
              >
                <CardContent className="flex h-full flex-1 flex-col gap-3 p-[26px]">
                  <span
                    className={`font-mono text-[10px] tracking-[0.16em] ${
                      isYellow ? "text-[#FFC044]" : "text-[#BFD9FF]"
                    }`}
                  >
                    ROLE · {role.number}
                  </span>

                  <h3 className="mt-2 font-display text-[28px] font-semibold tracking-[-0.025em]">
                    {role.title}
                  </h3>

                  <span className="text-[13px] text-[#8A8A86]">
                    {role.subtitle}
                  </span>

                  <p className="flex-1 text-base leading-[1.5] text-[#B8B8B4]">
                    {role.description}
                  </p>

                  <Link
                    href={role.href}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#FFC044] transition-all duration-300 group-hover:gap-3"
                  >
                    {role.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EveryRole;
