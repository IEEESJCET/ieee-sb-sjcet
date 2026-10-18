import Image from "next/image";

interface LogoItem {
  name: string;
  src: string;
  width: number;
  height: number;
  className?: string;
}

const LOGOS: LogoItem[] = [
  {
    name: "IEEE Women in Engineering (WIE)",
    src: "/logos/WIE.webp",
    width: 220,
    height: 110,
  },
  {
    name: "IEEE Robotics & Automation Society (RAS)",
    src: "/logos/RAS.webp",
    width: 280,
    height: 110,
  },
  {
    name: "IEEE Industry Applications Society (IAS)",
    src: "/logos/IAS.webp",
    width: 250,
    height: 110,
  },
  {
    name: "IEEE Power & Energy Society (PES)",
    src: "/logos/IEEE-PES.webp",
    width: 240,
    height: 110,
  },
  {
    name: "IEEE SIGHT",
    src: "/logos/ieee-sight-logo.webp",
    width: 270,
    height: 110,
  },
  {
    name: "IEEE Computer Society (CS)",
    src: "/logos/IEEE-CS_LogoTM_black.webp",
    width: 310,
    height: 110,
  },
];

export default function LogoTrack() {
  return (
    <section className="w-full overflow-hidden border-y border-black/15 bg-white py-2 mt-0 mb-8 sm:mb-10 lg:mb-14 select-none">
      <div className="w-full flex items-center h-[110px] sm:h-[130px] lg:h-[150px] overflow-hidden">
        {/* Continuous Infinite Marquee Track moving from Right to Left */}
        <div className="flex items-center animate-logo-track shrink-0">
          {/* First set of logos */}
          <div className="flex items-center gap-10 sm:gap-14 lg:gap-20 px-6 sm:px-10 lg:px-14 shrink-0">
            {LOGOS.map((logo, index) => (
              <div
                key={`logo-1-${index}`}
                className="flex items-center justify-center shrink-0 h-[50px] sm:h-[65px] lg:h-[75px] w-auto max-w-[150px] sm:max-w-[200px] lg:max-w-[240px] transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain max-h-full w-auto"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            ))}
          </div>

          {/* Duplicate set for 100% seamless infinite scroll */}
          <div className="flex items-center gap-10 sm:gap-14 lg:gap-20 px-6 sm:px-10 lg:px-14 shrink-0" aria-hidden="true">
            {LOGOS.map((logo, index) => (
              <div
                key={`logo-2-${index}`}
                className="flex items-center justify-center shrink-0 h-[50px] sm:h-[65px] lg:h-[75px] w-auto max-w-[150px] sm:max-w-[200px] lg:max-w-[240px] transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain max-h-full w-auto"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            ))}
          </div>

          {/* Third set to ensure ultra-wide screens never run out of elements */}
          <div className="flex items-center gap-10 sm:gap-14 lg:gap-20 px-6 sm:px-10 lg:px-14 shrink-0" aria-hidden="true">
            {LOGOS.map((logo, index) => (
              <div
                key={`logo-3-${index}`}
                className="flex items-center justify-center shrink-0 h-[50px] sm:h-[65px] lg:h-[75px] w-auto max-w-[150px] sm:max-w-[200px] lg:max-w-[240px] transition-transform duration-300 hover:scale-105"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain max-h-full w-auto"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}