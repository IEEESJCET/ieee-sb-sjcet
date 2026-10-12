import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { SocietyConfig } from "@/config/societies";

interface SocietyPageContentProps {
  society: SocietyConfig;
}

export default function SocietyPageContent({ society }: SocietyPageContentProps) {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Universal Navbar */}
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center py-10 sm:py-14 lg:py-20 px-4 sm:px-8 lg:px-12 gap-16 sm:gap-20 lg:gap-28">
        {/* SECTION 1: About Our Chapter */}
        <section className="w-full max-w-[1240px] flex flex-col items-center">
          {/* Heading: About Our Chapter */}
          <h1 className="font-calsans text-black text-3xl sm:text-5xl lg:text-[64px] xl:text-[76px] font-normal leading-tight text-center mb-8 sm:mb-12 lg:mb-16 select-none">
            About Our Chapter
          </h1>

          {/* Logo & <Content> Side-by-Side */}
          <div className="w-full flex flex-col md:flex-row items-center justify-around gap-8 lg:gap-14 py-4 sm:py-6">
            {/* Left: Respective Society Logo */}
            <div className="w-full md:w-1/2 max-w-[480px] h-[150px] sm:h-[200px] lg:h-[240px] flex items-center justify-center p-4">
              <Image
                src={society.logo}
                alt={`${society.name} Logo`}
                width={society.logoWidth}
                height={society.logoHeight}
                priority
                className="object-contain max-h-full max-w-full w-auto h-auto transition-transform hover:scale-105"
                style={{ width: "auto", height: "auto" }}
              />
            </div>

            {/* Right: Content text */}
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left justify-center">
              {society.about ? (
                <div className="flex flex-col gap-3 max-w-[560px]">
                  {society.tagline && (
                    <h2 className="font-calsans text-2xl sm:text-3xl lg:text-4xl text-neutral-900 font-normal italic tracking-tight">
                      {society.tagline}
                    </h2>
                  )}
                  <p className="font-sans text-neutral-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                    {society.about}
                  </p>
                </div>
              ) : (
                <span className="font-calsans text-black text-3xl sm:text-5xl lg:text-[64px] xl:text-[72px] font-normal leading-none tracking-wide select-none">
                  &lt;Content&gt;
                </span>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 2: Chapter Execom Card */}
        <section className="w-full max-w-[1240px] flex justify-center">
          <div
            className="w-full rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 lg:p-14 flex flex-col items-center shadow-xl"
            style={{
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Top Badge: e.g. "CS Chapter" */}
            <div
              className="w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[620px] h-[64px] sm:h-[84px] lg:h-[105px] rounded-[18px] sm:rounded-[26px] lg:rounded-[34px] flex items-center justify-center px-6 shadow-md shrink-0"
              style={{
                background: "linear-gradient(0deg, #0066AF -31%, #010102 100%)",
              }}
            >
              <h2 className="font-calsans text-white text-xl sm:text-3xl lg:text-[42px] font-normal leading-none tracking-wide text-center select-none">
                {society.chapterName}
              </h2>
            </div>

            {/* 3 Execom Cards side-by-side */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 w-full max-w-[1040px] mt-8 sm:mt-12 lg:mt-14">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex flex-col items-center">
                  {/* White card with <photo> */}
                  <div
                    className="w-full aspect-[478.7/507.8] max-w-[280px] lg:max-w-[320px] rounded-[20px] sm:rounded-[26px] lg:rounded-[32px] bg-white flex items-center justify-center shadow-lg p-4 transition-transform hover:scale-[1.02]"
                  >
                    <span className="font-calsans text-black text-2xl sm:text-3xl lg:text-[38px] font-normal tracking-wide select-none">
                      &lt;photo&gt;
                    </span>
                  </div>

                  {/* Label: <name & pos> */}
                  <span className="font-calsans text-white text-base sm:text-lg lg:text-2xl font-normal tracking-wide text-center mt-3 sm:mt-4 select-none">
                    &lt;name &amp; pos&gt;
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Events Card */}
        <section className="w-full max-w-[1240px] flex justify-center">
          <div
            className="w-full rounded-[28px] sm:rounded-[44px] lg:rounded-[60px] p-6 sm:p-10 lg:p-16 flex flex-col items-center shadow-2xl"
            style={{
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Top Title: Events */}
            <h2 className="font-calsans text-white text-4xl sm:text-6xl lg:text-7xl font-normal leading-none tracking-wide text-center mb-8 sm:mb-12 lg:mb-16 select-none">
              Events
            </h2>

            {/* Events Grid: 3 events per row on desktop, 2 events per row on mobile */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 w-full max-w-[1080px]">
              {Array.from({ length: 12 }).map((_, index) => (
                <div key={index} className="flex flex-col items-center">
                  {/* White Card */}
                  <div
                    className="w-full aspect-[488/525] rounded-[16px] sm:rounded-[20px] lg:rounded-[24px] bg-white shadow-md flex items-center justify-center p-3 transition-transform hover:scale-[1.03]"
                  >
                    {/* Placeholder content inside card if needed */}
                  </div>

                  {/* Description underneath: <evnt desc> */}
                  <span className="font-calsans text-white text-xs sm:text-sm md:text-base lg:text-lg font-normal tracking-wide text-center mt-2 sm:mt-3 select-none">
                    &lt;evnt desc&gt;
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}