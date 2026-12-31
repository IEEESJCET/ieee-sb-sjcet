import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SocietyEventsSection from "@/components/society/SocietyEventsSection";
import type { EventItem } from "@/config/events";
import type { SocietyConfig } from "@/config/societies";

interface SocietyPageContentProps {
  society: SocietyConfig;
  events?: EventItem[];
}

export default function SocietyPageContent({
  society,
  events = [],
}: SocietyPageContentProps) {
  const execomCount = society.execom?.length ?? 0;
  const execomCardWidthClass =
    execomCount === 1
      ? "w-full max-w-[240px]"
      : execomCount >= 5
        ? "w-[calc(50%-0.375rem)] max-w-[210px] sm:max-w-none sm:w-[calc(33.333%-0.9rem)] lg:w-[calc(20%-1.25rem)] lg:max-w-[272px]"
        : execomCount === 4
          ? "w-[calc(50%-0.375rem)] max-w-[210px] sm:max-w-none sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.2rem)] lg:max-w-[300px]"
          : "w-[calc(50%-0.375rem)] max-w-[210px] sm:max-w-none sm:w-[calc(33.333%-0.9rem)] lg:max-w-[300px]";

  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Universal Navbar */}
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center py-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 gap-10 sm:gap-12 lg:gap-14">
        {/* SECTION 1: About Our Chapter */}
        <section className="w-full max-w-[1440px] flex flex-col items-center">
          {/* Heading: About Our Chapter */}
          <h1 className="font-calsans text-black text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-normal leading-tight text-center mb-4 sm:mb-6 lg:mb-8 select-none">
            About Our Chapter
          </h1>

          {/* Logo & <Content> Side-by-Side */}
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12 py-2 sm:py-4">
            {/* Left: Respective Society Logo */}
            <div className="w-full flex items-center justify-center shrink-0 max-w-[260px] sm:max-w-[380px] md:w-[42%] md:max-w-[420px] lg:max-w-[450px] h-[100px] sm:h-[150px] lg:h-[175px]">
              <div
                className="relative w-full h-full"
                style={
                  society.logoScale
                    ? {
                        width: `${society.logoScale * 100}%`,
                        height: `${society.logoScale * 100}%`,
                      }
                    : undefined
                }
              >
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
            </div>

            {/* Right: Content text */}
            <div className="w-full md:flex-1 flex flex-col items-center md:items-start text-center md:text-left justify-center">
              {society.about ? (
                <div className="flex flex-col gap-3 w-full">
                  {society.tagline && (
                    <h2 className="font-calsans text-xl sm:text-3xl lg:text-4xl text-neutral-900 font-normal italic tracking-tight">
                      {society.tagline}
                    </h2>
                  )}
                  <p className="font-sans text-neutral-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                    {society.about}
                  </p>
                  {society.learnMoreUrl && (
                    <div className="pt-1.5 flex justify-center md:justify-start">
                      <a
                        href={society.learnMoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0066AF] text-white px-3.5 py-1.5 font-sans text-xs sm:text-sm font-semibold hover:bg-[#004f8a] transition-colors shadow-sm"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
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
              className="w-fit min-w-[200px] sm:min-w-[240px] max-w-full h-[44px] sm:h-[50px] lg:h-[56px] rounded-[14px] sm:rounded-[16px] lg:rounded-[18px] flex items-center justify-center px-6 sm:px-8 shadow-md shrink-0"
              style={{
                background: "linear-gradient(0deg, #0066AF -31%, #010102 100%)",
              }}
            >
              <h2 className="font-calsans text-white text-lg sm:text-xl lg:text-2xl font-normal leading-none tracking-wide text-center select-none whitespace-nowrap">
                {society.chapterName}
              </h2>
            </div>

            {/* Chapter Execom Cards */}
            {society.execom && society.execom.length > 0 ? (
              <div className="flex flex-wrap justify-center w-full mt-6 sm:mt-8 lg:mt-10 gap-3 sm:gap-5 lg:gap-6">
                {society.execom.map((member) => (
                  <div
                    key={member.name}
                    className={`flex flex-col items-center min-w-0 ${execomCardWidthClass}`}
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
                        <div
                          className="absolute inset-0"
                          style={
                            member.imageScale
                              ? {
                                  transform: `scale(${member.imageScale})`,
                                  transformOrigin:
                                    member.imageOrigin ||
                                    member.imagePosition ||
                                    "50% 25%",
                                }
                              : undefined
                          }
                        >
                          <Image
                            src={member.image}
                            alt={`${member.name} — ${member.position}`}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 260px, 300px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            style={{ objectPosition: member.imagePosition || "50% 25%" }}
                          />
                        </div>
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
                    <span className="w-full font-calsans font-normal tracking-wide text-center mt-2.5 sm:mt-3 leading-snug text-black text-sm sm:text-lg lg:text-[19px] break-words px-0.5">
                      {member.name}
                    </span>
                    <span className="w-full font-sans text-center mt-0.5 sm:mt-1 leading-snug text-neutral-600 text-[11px] sm:text-sm max-w-[240px] break-words px-0.5">
                      {member.position}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 w-full max-w-[840px] mt-8 sm:mt-10 lg:mt-12">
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
        <SocietyEventsSection society={society} events={events} />
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}