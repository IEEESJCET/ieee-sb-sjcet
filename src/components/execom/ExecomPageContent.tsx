import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  EXECOM_YEAR_LIST,
  type ExecomMember,
  type ExecomSection,
  type ExecomYearConfig,
} from "@/config/execom";

interface ExecomPageContentProps {
  execom: ExecomYearConfig;
}

function ExecomMemberCard({
  member,
  isSingle = false,
  columns = 5,
}: {
  member: ExecomMember;
  isSingle?: boolean;
  columns?: 5 | 6;
}) {
  const cardVisual = (
    <>
      {member.image ? (
        <div
          className="absolute inset-0"
          style={
            member.imageScale
              ? {
                  transform: `scale(${member.imageScale})`,
                  transformOrigin:
                    member.imageOrigin || member.imagePosition || "50% 25%",
                }
              : undefined
          }
        >
          <Image
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            fill
            unoptimized
            sizes="(max-width: 640px) 220px, 250px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ objectPosition: member.imagePosition || "50% 25%" }}
          />
        </div>
      ) : (
        <span className="font-calsans text-black text-xl sm:text-2xl font-normal tracking-wide select-none">
          &lt;photo&gt;
        </span>
      )}

      {member.profileUrl && (
        <span
          className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-black/75 text-white group-hover:bg-[#0066AF] flex items-center justify-center shadow-md backdrop-blur-sm transition-colors"
          aria-hidden="true"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </span>
      )}
    </>
  );

  const cardWidthClass = isSingle
    ? "w-full max-w-[220px]"
    : columns === 6
      ? "w-[calc(50%-0.375rem)] max-w-[210px] sm:w-[calc(50%-0.65rem)] sm:max-w-[240px] md:w-[calc(33.333%-0.85rem)] lg:w-[calc(16.6667%-1.1rem)] lg:max-w-[245px]"
      : "w-[calc(50%-0.375rem)] max-w-[210px] sm:w-[calc(50%-0.65rem)] sm:max-w-[240px] md:w-[calc(33.333%-0.85rem)] lg:w-[calc(20%-1.05rem)] lg:max-w-[245px]";

  return (
    <div className={`flex flex-col items-center min-w-0 ${cardWidthClass}`}>
      {member.profileUrl ? (
        <a
          href={member.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${member.name} profile`}
          className="relative w-full aspect-[478.7/507.8] rounded-[16px] sm:rounded-[20px] lg:rounded-[22px] bg-white flex items-center justify-center overflow-hidden shadow-lg transition-transform hover:scale-[1.02] group"
        >
          {cardVisual}
        </a>
      ) : (
        <div className="relative w-full aspect-[478.7/507.8] rounded-[16px] sm:rounded-[20px] lg:rounded-[22px] bg-white flex items-center justify-center overflow-hidden shadow-lg transition-transform hover:scale-[1.02] group">
          {cardVisual}
        </div>
      )}

      <span className="w-full font-calsans text-white text-xs sm:text-base lg:text-lg font-normal tracking-wide text-center mt-2 sm:mt-2.5 leading-snug break-words px-0.5">
        {member.name}
      </span>
      <span className="w-full font-sans text-sky-200 text-[11px] sm:text-xs text-center mt-0.5 leading-snug max-w-[220px] break-words px-0.5">
        {member.role}
      </span>
    </div>
  );
}

function ExecomSectionContainer({
  title,
  members,
  columns = 5,
}: {
  title: string;
  members: ExecomMember[];
  columns?: 5 | 6;
}) {
  return (
    <section className="w-full flex justify-center">
      <div
        className="w-full rounded-[20px] sm:rounded-[28px] p-3.5 sm:p-6 lg:p-7 xl:p-8 flex flex-col items-center shadow-xl"
        style={{
          background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
        }}
      >
        {/* Section Header Pill */}
        <div
          className="w-full max-w-[280px] sm:max-w-[400px] lg:max-w-[460px] min-h-[46px] sm:min-h-[60px] lg:min-h-[68px] rounded-[14px] sm:rounded-[20px] lg:rounded-[24px] flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 shadow-md shrink-0"
          style={{
            background: "linear-gradient(0deg, #0066AF -31%, #010102 100%)",
          }}
        >
          <h2 className="font-calsans text-white text-base sm:text-xl lg:text-[26px] font-normal leading-tight tracking-wide text-center select-none">
            {title}
          </h2>
        </div>

        {/* Centered Members Grid */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-5 w-full mt-5 sm:mt-7 lg:mt-8">
          {members.map((member) => (
            <ExecomMemberCard
              key={`${member.id}-${member.name}-${member.role}`}
              member={member}
              isSingle={members.length === 1}
              columns={columns}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ExecomPageContent({ execom }: ExecomPageContentProps) {
  const sections: ExecomSection[] =
    execom.sections && execom.sections.length > 0
      ? execom.sections
      : [
          {
            id: "team",
            title: `${execom.title} Team`,
            members: execom.members,
          },
        ];

  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 lg:pt-10 pb-12 sm:pb-16 lg:pb-20 flex flex-col items-center gap-8 sm:gap-10">
        {/* Page Heading */}
        <div className="w-full flex flex-col items-center justify-center text-center">
          <h1 className="font-calsans text-black text-3xl sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[74px] font-normal leading-none tracking-tight select-none">
            {execom.title}
          </h1>
          <p className="mt-3 text-neutral-700 text-sm sm:text-base font-sans max-w-2xl">
            {execom.subtitle}
          </p>

          {/* Year Switcher */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {EXECOM_YEAR_LIST.map((year) => {
              const isCurrent = year === execom.year;
              return (
                <Link
                  key={year}
                  href={`/execom/${year}`}
                  className={`px-3.5 py-1 rounded-full font-calsans text-xs sm:text-sm transition-all border ${
                    isCurrent
                      ? "bg-[#0066AF] text-white border-[#0066AF] shadow-sm"
                      : "bg-white text-black border-black/15 hover:border-[#0066AF] hover:text-[#0066AF]"
                  }`}
                >
                  {year}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Execom Sections */}
        {sections.map((section) => (
          <ExecomSectionContainer
            key={section.id}
            title={section.title}
            members={section.members}
            columns={section.columns}
          />
        ))}
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
