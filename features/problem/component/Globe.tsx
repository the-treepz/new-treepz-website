
import { hubs } from "@/data/siteData";
import { Badge } from "@/components/ui/badge";

const stats = [
  { value: "25", label: "cities" },
  { value: "6", label: "countries" },
  { value: "4", label: "continents" },
];

export default function Globe() {
  return (
    <section
      id="global-presence"
      className="relative overflow-hidden bg-[#05070A] px-5 pb-20 pt-20 text-white sm:px-8 lg:px-[72px] lg:pb-20 lg:pt-40"
    >
      {/* Heading */}
      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col gap-6">

        {/* Section label */}
        <div
          data-reveal
          className="flex items-center gap-3.5 font-mono text-xs tracking-[0.18em] text-[#FFC044]"
        >
          <span>[03] ONE ENGINE, MANY CITIES</span>
          <span className="h-px flex-1 bg-[#2A2A2A]" />
        </div>

        {/* Heading and statistics */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            data-reveal
            className="max-w-[820px] font-display text-[clamp(36px,4.6vw,68px)] font-semibold leading-none tracking-[-0.04em]"
          >
            The same engine, moving people across four continents.
          </h2>

          <div
            data-reveal
            className="flex gap-6 sm:gap-10"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1"
              >
                <span className="font-display text-[clamp(32px,3.4vw,48px)] font-semibold leading-none tracking-[-0.04em] text-[#FFC044]">
                  {stat.value}
                </span>

                <span className="text-[13px] text-[#B8B8B4]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Globe visualization */}
      <div className="relative mx-auto mt-6 h-[420px] max-w-[1400px] sm:h-[560px] lg:h-[760px]">
        <canvas
          data-globe
          aria-label="A slowly turning globe at night with glowing yellow routes linking Treepz cities: Lagos, Abuja, Accra, Nairobi, Kampala and Toronto."
          className="absolute inset-0 block h-full w-full"
        />

        {/* Bottom fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-transparent to-[#05070A]" />
      </div>

      {/* City badges */}
      <div
        data-reveal
        className="relative z-10 mx-auto -mt-10 flex max-w-[1280px] flex-wrap justify-center gap-2"
      >
        {hubs.map((hub) => (
          <Badge
            key={`${hub.city}-${hub.country}`}
            variant="outline"
            className="flex h-auto items-center gap-2 rounded-full border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-[13px] font-normal text-white hover:bg-white/[0.08]"
          >
            <span className="size-1.5 rounded-full bg-[#FFC044]" />

            <span>{hub.city}</span>

            <span className="text-[#8A8A86]">
              {hub.country}
            </span>
          </Badge>
        ))}
      </div>
    </section>
  );
}
