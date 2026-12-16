import Image from "next/image";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import type { SocietyConfig } from "@/config/societies";

interface SocietyPageContentProps {
  society: SocietyConfig;
}

export default function SocietyPageContent({ society }: SocietyPageContentProps) {
  const execomCount = society.execom?.length ?? 0;
  const execomCardWidthClass =
    execomCount >= 5
      ? "sm:w-[calc(33.333%-0.9rem)] lg:w-[calc(20%-1.25rem)] lg:max-w-[272px]"
      : execomCount === 4
        ? "sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.2rem)] lg:max-w-[300px]"
        : "sm:w-[calc(33.333%-0.9rem)] lg:max-w-[300px]";

  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Universal Navbar */}
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center py-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 gap-10 sm:gap-12 lg:gap-14">
        {/* SECTION 1: About Our Chapter */}
        <section className="w-full max-w-[1440px] flex flex-col items-center">
          {/* Heading: About Our Chapter */}
          <h1 className="font-calsans text-black text-3xl sm:text-5xl lg:text-[56px] xl:text-[64px] font-normal leading-tight text-center mb-6 sm:mb-8 lg:mb-10 select-none">
            About Our Chapter
          </h1>

          {/* Logo & <Content> Side-by-Side */}
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12 py-2 sm:py-4">
            {/* Left: Respective Society Logo */}
            <div className="relative w-full flex items-center justify-center shrink-0 max-w-[300px] sm:max-w-[380px] md:w-[42%] md:max-w-[420px] lg:max-w-[450px] h-[120px] sm:h-[150px] lg:h-[175px]">
              <Image
                src={society.logo}
                alt={`${society.name} Logo`}
                fill
                unoptimized
                priority
                sizes="(max-width: 768px) 85vw, 450px"
                className="object-contain transition-transform hover:scale-105"
              />
            </div>

            {/* Right: Content text */}
            <div className="w-full md:flex-1 flex flex-col items-center md:items-start text-center md:text-left justify-center">
              {society.about ? (
                <div className="flex flex-col gap-3 w-full">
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

        {/* SECTION 2: Chapter Execom */}
        <section className="w-full max-w-[1440px] flex justify-center">
          <div className="w-full flex flex-col items-center">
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
              <div className="flex flex-wrap justify-center w-full mt-6 sm:mt-8 lg:mt-10 gap-4 sm:gap-5 lg:gap-6">
                {society.execom.map((member) => (
                  <div
                    key={member.name}
                    className={`flex flex-col items-center w-full max-w-[260px] ${execomCardWidthClass}`}
                  >
                    {/* Member Photo Card with Icon Link */}
                    <a
                      href={member.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${member.name} profile`}
                      className="relative w-full aspect-[478.7/507.8] rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-white flex items-center justify-center overflow-hidden transition-transform hover:scale-[1.02] group block shadow-md border border-black/10"
                    >
                      {member.image ? (
                        <Image
                          src={member.image}
                          alt={`${member.name} — ${member.position}`}
                          fill
                          unoptimized
                          sizes="(max-width: 640px) 260px, 300px"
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
                    <span className="font-calsans font-normal tracking-wide text-center mt-3 leading-snug text-black text-base sm:text-lg lg:text-[19px]">
                      {member.name}
                    </span>
                    <span className="font-sans text-center mt-1 leading-snug text-neutral-600 text-xs sm:text-sm max-w-[240px]">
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
                      className="w-full aspect-[478.7/507.8] max-w-[240px] lg:max-w-[250px] rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-white border border-black/10 flex items-center justify-center shadow-md p-4 transition-transform hover:scale-[1.02]"
                    >
                      <span className="font-calsans text-black text-2xl sm:text-3xl font-normal tracking-wide select-none">
                        &lt;photo&gt;
                      </span>
                    </div>

                    {/* Label: <name & pos> */}
                    <span className="font-calsans text-black text-base sm:text-lg lg:text-xl font-normal tracking-wide text-center mt-3 sm:mt-4 select-none">
                      &lt;name &amp; pos&gt;
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Events Card */}
        <section className="w-full max-w-[1440px] flex justify-center">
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

            {/* Events Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 w-full max-w-[1320px]">
              {Array.from({ length: 10 }).map((_, index) => (
                <div key={index} className="flex flex-col items-center">
                  {/* White Card */}
                  <div className="w-full aspect-[488/525] bg-white shadow-md flex items-center justify-center p-2.5 sm:p-3 transition-transform hover:scale-[1.03] rounded-[12px] sm:rounded-[14px] lg:rounded-[16px]">
                    {/* Placeholder content inside card if needed */}
                  </div>

                  {/* Description underneath: <evnt desc> */}
                  <span className="font-calsans text-white font-normal tracking-wide text-center mt-2 select-none text-xs sm:text-sm">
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