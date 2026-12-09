import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { EXECOM_YEAR_LIST, type ExecomYearConfig } from "@/config/execom";

interface ExecomPageContentProps {
  execom: ExecomYearConfig;
}

export default function ExecomPageContent({ execom }: ExecomPageContentProps) {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      <main className="flex-1 w-full max-w-[1360px] mx-auto px-3.5 sm:px-6 md:px-8 lg:px-12 pt-6 sm:pt-10 lg:pt-14 pb-16 sm:pb-20 lg:pb-28 flex flex-col items-center">
        {/* Page Heading */}
        <div className="w-full max-w-[1016px] flex flex-col items-center justify-center mb-8 sm:mb-12 md:mb-14 text-center">
          <h1 className="font-calsans text-black text-4xl sm:text-6xl md:text-7xl lg:text-[92px] xl:text-[110px] font-normal leading-none tracking-tight select-none">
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

        {/* Execom Container matching Society Execom aesthetic */}
        <section className="w-full max-w-[1240px] flex justify-center">
          <div
            className="w-full rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 lg:p-14 flex flex-col items-center shadow-xl"
            style={{
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Top Badge */}
            <div
              className="w-full max-w-[320px] sm:max-w-[440px] lg:max-w-[540px] h-[60px] sm:h-[78px] lg:h-[94px] rounded-[18px] sm:rounded-[24px] lg:rounded-[30px] flex items-center justify-center px-6 shadow-md shrink-0"
              style={{
                background: "linear-gradient(0deg, #0066AF -31%, #010102 100%)",
              }}
            >
              <h2 className="font-calsans text-white text-xl sm:text-3xl lg:text-[38px] font-normal leading-none tracking-wide text-center select-none">
                {execom.title} Team
              </h2>
            </div>

            {/* Members Grid: 2 per row on mobile, 3 per row on desktop */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 lg:gap-10 w-full max-w-[1040px] mt-8 sm:mt-12 lg:mt-14">
              {execom.members.map((member) => (
                <div key={member.id} className="flex flex-col items-center">
                  {/* Photo Card */}
                  <div className="relative w-full aspect-[478.7/507.8] max-w-[280px] lg:max-w-[320px] rounded-[16px] sm:rounded-[24px] lg:rounded-[30px] bg-white flex items-center justify-center shadow-lg overflow-hidden p-3 sm:p-4 transition-transform hover:scale-[1.02]">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={`${member.name} — ${member.role}`}
                        fill
                        sizes="(max-width: 640px) 45vw, 320px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="font-calsans text-black text-lg sm:text-2xl lg:text-3xl font-normal tracking-wide select-none">
                        &lt;photo&gt;
                      </span>
                    )}
                  </div>

                  {/* Member Name & Role */}
                  <span className="font-calsans text-white text-sm sm:text-lg lg:text-2xl font-normal tracking-wide text-center mt-3 sm:mt-4 select-none">
                    {member.name}
                  </span>
                  <span className="font-sans text-sky-200 text-xs sm:text-sm lg:text-base text-center mt-0.5 select-none">
                    {member.role}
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

