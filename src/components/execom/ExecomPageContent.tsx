import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  EXECOM_YEAR_LIST,
  type ExecomMember,
  type ExecomYearConfig,
} from "@/config/execom";

interface ExecomPageContentProps {
  execom: ExecomYearConfig;
}

function ExecomMemberCard({ member }: { member: ExecomMember }) {
  const cardVisual = (
    <>
      {member.image ? (
        <Image
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          fill
          unoptimized
          sizes="(max-width: 640px) 240px, 250px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ objectPosition: member.imagePosition || "50% 25%" }}
        />
      ) : (
        <span className="font-calsans text-black text-xl sm:text-2xl font-normal tracking-wide select-none">
          &lt;photo&gt;
        </span>
      )}

      {member.profileUrl && (
        <span
          className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/75 text-white group-hover:bg-[#0066AF] flex items-center justify-center shadow-md backdrop-blur-sm transition-colors"
          aria-hidden="true"
        >
          <ExternalLink className="w-4 h-4" />
        </span>
      )}
    </>
  );

  return (
    <div className="flex flex-col items-center w-full max-w-[240px] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.4rem)] lg:max-w-[250px]">
      {member.profileUrl ? (
        <a
          href={member.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${member.name} profile`}
          className="relative w-full aspect-[478.7/507.8] rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-white flex items-center justify-center overflow-hidden shadow-lg transition-transform hover:scale-[1.02] group"
        >
          {cardVisual}
        </a>
      ) : (
        <div className="relative w-full aspect-[478.7/507.8] rounded-[20px] sm:rounded-[24px] lg:rounded-[28px] bg-white flex items-center justify-center overflow-hidden shadow-lg transition-transform hover:scale-[1.02] group">
          {cardVisual}
        </div>
      )}

      <span className="font-calsans text-white text-base sm:text-lg lg:text-xl font-normal tracking-wide text-center mt-3 leading-snug">
        {member.name}
      </span>
      <span className="font-sans text-sky-200 text-xs sm:text-sm text-center mt-1 leading-snug max-w-[230px]">
        {member.role}
      </span>
    </div>
  );
}

function ExecomSectionContainer({
  title,
  members,
}: {
  title: string;
  members: ExecomMember[];
}) {
  return (
    <section className="w-full max-w-[980px] flex justify-center">
      <div
        className="w-full rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 lg:p-10 flex flex-col items-center shadow-xl"
        style={{
          background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
        }}
      >
        {/* Section Header Pill */}
        <div
          className="w-full max-w-[320px] sm:max-w-[460px] lg:max-w-[540px] min-h-[58px] sm:min-h-[74px] lg:min-h-[84px] rounded-[18px] sm:rounded-[24px] lg:rounded-[28px] flex items-center justify-center px-6 py-3 shadow-md shrink-0"
          style={{
            background: "linear-gradient(0deg, #0066AF -31%, #010102 100%)",
          }}
        >
          <h2 className="font-calsans text-white text-lg sm:text-2xl lg:text-[32px] font-normal leading-tight tracking-wide text-center select-none">
            {title}
          </h2>
        </div>

        {/* Centered Members Grid */}
        <div className="flex flex-wrap justify-center gap-5 sm:gap-6 lg:gap-8 w-full max-w-[840px] mt-8 sm:mt-10 lg:mt-12">
          {members.map((member) => (
            <ExecomMemberCard
              key={`${member.id}-${member.name}-${member.role}`}
              member={member}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ExecomPageContent({ execom }: ExecomPageContentProps) {
  const sections =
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

      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-14 pb-16 sm:pb-20 lg:pb-28 flex flex-col items-center gap-10 sm:gap-14">
        {/* Page Heading */}
        <div className="w-full max-w-[980px] flex flex-col items-center justify-center text-center">
          <h1 className="font-calsans text-black text-4xl sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[96px] font-normal leading-none tracking-tight select-none">
            {execom.title}
          </h1>
          <p className="mt-4 text-neutral-700 text-sm sm:text-base lg:text-lg font-sans max-w-2xl">
            {execom.subtitle}
          </p>

          {/* Year Switcher */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {EXECOM_YEAR_LIST.map((year) => {
              const isCurrent = year === execom.year;
              return (
                <Link
                  key={year}
                  href={`/execom/${year}`}
                  className={`px-4 py-1.5 rounded-full font-calsans text-sm sm:text-base transition-all border ${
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
          />
        ))}
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
