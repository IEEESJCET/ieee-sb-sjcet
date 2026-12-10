import Image from "next/image";
import { ExternalLink } from "lucide-react";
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

      <main className="flex-1 w-full flex flex-col items-center py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 gap-12 sm:gap-16 lg:gap-20">
        {/* SECTION 1: About Our Chapter */}
        <section className="w-full max-w-[980px] flex flex-col items-center">
          {/* Heading: About Our Chapter */}
          <h1 className="font-calsans text-black text-3xl sm:text-5xl lg:text-[56px] xl:text-[64px] font-normal leading-tight text-center mb-8 sm:mb-10 lg:mb-12 select-none">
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
        <section className="w-full max-w-[980px] flex justify-center">
          <div
            className="w-full rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 lg:p-10 flex flex-col items-center shadow-xl"
            style={{
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Top Badge: e.g. "CS Chapter" */}
            <div
              className="w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[480px] h-[58px] sm:h-[74px] lg:h-[88px] rounded-[18px] sm:rounded-[24px] lg:rounded-[28px] flex items-center justify-center px-6 shadow-md shrink-0"
              style={{
                background: "linear-gradient(0deg, #0066AF -31%, #010102 100%)",
              }}
            >
              <h2 className="font-calsans text-white text-xl sm:text-3xl lg:text-[36px] font-normal leading-none tracking-wide text-center select-none">
                {society.chapterName}
              </h2>
            </div>

            {/* Chapter Execom Cards */}
            {society.execom && society.execom.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-5 sm:gap-6 lg:gap-8 w-full max-w-[840px] mt-8 sm:mt-10 lg:mt-12">
                {society.execom.map((member) => (
                  <div
                    key={member.name}
                    className="flex flex-col items-center w-full max-w-[240px] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.4rem)] lg:max-w-[250px]"
                  >
                    {/* Member Photo Card with Icon Link */}
                    <a
                      href={member.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${member.name} profile`}
                      className="relative w-full aspect-[478.7/507.8] rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-white flex items-center justify-center overflow-hidden shadow-lg transition-transform hover:scale-[1.02] group block"
                    >
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={`${member.name} — ${member.position}`}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 240px, 250px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          style={{ objectPosition: member.imagePosition || "50% 25%" }}
                        />
                      ) : (
                        <span className="font-calsans text-black text-2xl sm:text-3xl font-normal tracking-wide select-none">
                          &lt;photo&gt;
                        </span>
                      )}

                      {/* Link Icon Badge */}
                      <span
                        className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/75 text-white group-hover:bg-[#0066AF] flex items-center justify-center shadow-md backdrop-blur-sm transition-colors"
                        aria-hidden="true"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </span>
                    </a>

                    {/* Name & Position */}
                    <span className="font-calsans text-white text-base sm:text-lg lg:text-xl font-normal tracking-wide text-center mt-3 leading-snug">
                      {member.name}
                    </span>
                    <span className="font-sans text-sky-200 text-xs sm:text-sm text-center mt-1 leading-snug max-w-[230px]">
                      {member.position}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 w-full max-w-[840px] mt-8 sm:mt-10 lg:mt-12">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex flex-col items-center">
                    {/* White card with <photo> */}
                    <div
                      className="w-full aspect-[478.7/507.8] max-w-[240px] lg:max-w-[250px] rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-white flex items-center justify-center shadow-lg p-4 transition-transform hover:scale-[1.02]"
                    >
                      <span className="font-calsans text-black text-2xl sm:text-3xl font-normal tracking-wide select-none">
                        &lt;photo&gt;
                      </span>
                    </div>

                    {/* Label: <name & pos> */}
                    <span className="font-calsans text-white text-base sm:text-lg lg:text-xl font-normal tracking-wide text-center mt-3 sm:mt-4 select-none">
                      &lt;name &amp; pos&gt;
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Events Card */}
        <section className="w-full max-w-[980px] flex justify-center">
          <div
            className="w-full rounded-[28px] sm:rounded-[40px] lg:rounded-[48px] p-6 sm:p-8 lg:p-12 flex flex-col items-center shadow-2xl"
            style={{
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Top Title: Events */}
            <h2 className="font-calsans text-white text-3xl sm:text-5xl lg:text-6xl font-normal leading-none tracking-wide text-center mb-8 sm:mb-10 lg:mb-12 select-none">
              Events
            </h2>

            {/* Events Grid: 3 events per row on desktop, 2 events per row on mobile */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full max-w-[860px]">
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