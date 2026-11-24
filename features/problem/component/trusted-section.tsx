
import { logos } from "@/data/siteData";
import Image from "next/image";

const TrustedSection = () => {
  return (
    <section className="trusted overflow-hidden bg-white py-16 sm:py-20 lg:py-24">

      {/* Heading */}
      <div className="mx-auto mb-12 max-w-1280px px-5 text-center sm:px-10 lg:px-[5vw]">
        <h2>
          Trusted by Leading Businesses & Professionals
        </h2>
      </div>

      {/* Logo marquee */}
      <div className="relative w-full overflow-hidden">

        {/* Optional fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-white to-transparent sm:w-28" />

        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-white to-transparent sm:w-28" />

        <div className="logo-marquee flex w-max items-center gap-12 sm:gap-6 lg:gap-2">

          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${index}`}
              className="relative flex h-24px w-36 shrink-0 items-center justify-center sm:h-16 sm:w-44"
            >
              <Image
                src={logo}
                alt={`Trusted company ${index % logos.length + 1}`}
                width={1600}
                height={1004}
                sizes="560px"
                className="h-full w-auto max-w-full object-contain opacity-70 duration-500 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default TrustedSection;
