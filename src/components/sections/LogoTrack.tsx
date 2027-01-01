import Image from "next/image";

interface LogoItem {
  name: string;
  src: string;
  width: number;
  height: number;
  className?: string;
  imageClassName?: string;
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
    className:
      "h-[80px] sm:h-[100px] lg:h-[116px] w-auto max-w-[225px] sm:max-w-[300px] lg:max-w-[360px] mx-1 sm:mx-2",
    imageClassName: "h-full",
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
  {
    name: "IEEE Communications Society (ComSoc)",
    src: "/logos/comsoc-black.svg",
    width: 300,
    height: 110,
  },
];

const TRACK_COPIES = [1, 2, 3] as const;

export default function LogoTrack() {
  return (
    <section className="w-full overflow-hidden border-y border-black/15 bg-white py-2 mt-0 mb-8 sm:mb-10 lg:mb-14 select-none">
      <div className="w-full flex items-center h-[110px] sm:h-[130px] lg:h-[150px] overflow-hidden">
        {/* Continuous Infinite Marquee Track moving from Right to Left */}
        <div className="flex items-center animate-logo-track shrink-0">
          {TRACK_COPIES.map((copy) => (
            <div
              key={`logo-set-${copy}`}
              className="flex items-center gap-10 sm:gap-14 lg:gap-20 px-6 sm:px-10 lg:px-14 shrink-0"
              aria-hidden={copy > 1 || undefined}
            >
              {LOGOS.map((logo, index) => (
                <div
                  key={`logo-${copy}-${index}`}
                  className={`flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-105 ${
                    logo.className ??
                    "h-[50px] sm:h-[65px] lg:h-[75px] w-auto max-w-[150px] sm:max-w-[200px] lg:max-w-[240px]"
                  }`}
                >
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    width={logo.width}
                    height={logo.height}
                    unoptimized={logo.src.endsWith(".svg")}
                    className={`object-contain max-h-full w-auto ${logo.imageClassName ?? ""}`}
                    style={
                      logo.imageClassName
                        ? { width: "auto" }
                        : { width: "auto", height: "auto" }
                    }
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}