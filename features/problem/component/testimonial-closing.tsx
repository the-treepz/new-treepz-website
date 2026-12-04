
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function TestimonialSection() {
  return (
    <section
      data-theme="dark"
      data-screen-label="Testimonial"
      className="relative flex min-h-[92svh] items-end overflow-hidden bg-[#0A0A0A] text-white"
    >
      {/* Background image */}
      <div
        data-parallax="0.12"
        className="absolute -top-[12%] left-0 h-[124%] w-full"
      >
        <Image
          src="/assets/site/testimonial-park.png"
          alt="Drivers seated at the CMS T&M launch"
          fill
          priority={false}
          sizes="100vw"
          className="object-cover object-[50%_35%] opacity-[0.55]"
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-[#0A0A0A]/20 via-[#0A0A0A]/45 to-[#0A0A0A]/90" />

      {/* Content */}
      <blockquote className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-7 px-5 py-[clamp(80px,10vw,140px)] sm:px-10 lg:px-[5vw]">
        <span
          data-reveal
          className="font-mono text-xs tracking-[0.18em] text-[#FFC044]"
        >
          [04] FROM THE FIELD
        </span>

        <p
          data-split
          className="max-w-[1000px] font-display text-[clamp(28px,3.8vw,56px)] font-medium leading-[1.1] tracking-[-0.03em]"
        >
          Before TMO, our parks ran on paper and trust. Now every trip, every
          fare and every driver&apos;s day is on record. Our drivers go home
          knowing exactly what they earned, our riders don&apos;t need cash,
          and for the first time we can see the whole operation in one place.
        </p>

        <footer
          data-reveal
          className="text-[15px] text-[#B8B8B4]"
        >
          — CMS T&M
        </footer>
      </blockquote>
    </section>
  );
}

export function ClosingSection() {
  const navigate = useRouter()
  return (
    <section
      id="demo"
      data-theme="dark"
      data-screen-label="Closing"
      className="relative overflow-hidden border-t border-[#1A1A1A] bg-[#0A0A0A] px-5 py-[clamp(140px,18vw,240px)] text-white sm:px-10 lg:px-[5vw]"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,192,68,0.10)_0%,rgba(255,192,68,0)_60%)]" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col items-start gap-10">
        <span
          data-reveal
          className="font-mono text-xs tracking-[0.18em] text-[#FFC044]"
        >
          [05] ALWAYS ON
        </span>

        <h2
          data-split
          className="max-w-[1200px] font-display text-[clamp(56px,10vw,168px)] font-semibold leading-[0.92] tracking-[-0.05em]"
        >
          The system that never sleeps.
        </h2>

        <p
          data-reveal
          className="max-w-[620px] text-[clamp(17px,1.5vw,20px)] leading-[1.55] text-[#B8B8B4] [text-wrap:pretty]"
        >
          Your buses run every day. Your technology should too. Power your
          whole operation on Treepz, from the first departure to the final
          audit.
        </p>

        <Button
          onClick={() => {
           navigate.push("/book-a-demo")
          }}
          className="h-auto rounded-full bg-[#FFC044] px-[30px] py-[18px] text-[17px] font-semibold text-[#0A0A0A] shadow-[0_0_40px_rgba(255,192,68,0.4)] transition-all duration-300 hover:bg-[#FFCF6B] hover:shadow-[0_0_55px_rgba(255,192,68,0.5)]"
        >
          Book a demo
        </Button>
      </div>
    </section>
  );
}
