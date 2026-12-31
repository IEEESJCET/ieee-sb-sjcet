import Image from "next/image";
import type { SbaDepartment, SbaMember, SbaTier } from "@/config/sba";

interface SbaPageContentProps {
  head: SbaMember;
  coordinators: SbaMember[];
  subSbas: SbaMember[];
  departments: SbaDepartment[];
}

const TIER_BADGE: Record<SbaTier, string> = {
  sba: "SBA",
  coordinator: "Coordinator",
  "sub-sba": "Sub-SBA",
  "dept-ambassador": "Dept. Ambassador",
  "class-rep": "Class Rep",
};

const TIER_BADGE_CLASSES: Record<SbaTier, string> = {
  sba: "bg-amber-400 text-black",
  coordinator: "bg-emerald-300 text-black",
  "sub-sba": "bg-sky-300 text-black",
  "dept-ambassador": "bg-white text-[#002B49]",
  "class-rep": "bg-black/75 text-sky-200 border border-white/25",
};

function SbaMemberCard({
  member,
  size = "default",
}: {
  member: SbaMember;
  size?: "featured" | "sub" | "default";
}) {
  const widthClass =
    size === "featured"
      ? "w-full max-w-[235px] sm:max-w-[255px]"
      : size === "sub"
        ? "w-[calc(50%-0.375rem)] max-w-[220px] sm:w-[230px]"
        : "w-[calc(50%-0.375rem)] max-w-[205px] sm:w-[195px] md:w-[210px] lg:w-[220px]";

  return (
    <div className={`flex flex-col items-center min-w-0 ${widthClass}`}>
      <div className="relative w-full aspect-[478.7/507.8] rounded-[16px] sm:rounded-[20px] lg:rounded-[22px] bg-white flex items-center justify-center overflow-hidden shadow-lg transition-transform hover:scale-[1.02] group">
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
              sizes="(max-width: 640px) 220px, 255px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              style={{ objectPosition: member.imagePosition || "50% 25%" }}
            />
          </div>
        ) : (
          <span className="font-calsans text-black text-xl sm:text-2xl font-normal tracking-wide select-none">
            &lt;photo&gt;
          </span>
        )}

        <span
          className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full font-sans text-[10px] sm:text-[11px] font-semibold tracking-wide shadow-sm ${TIER_BADGE_CLASSES[member.tier]}`}
        >
          {TIER_BADGE[member.tier]}
        </span>
      </div>

      <span className="w-full font-calsans text-white text-sm sm:text-base lg:text-lg font-normal tracking-wide text-center mt-2 sm:mt-2.5 leading-snug break-words px-0.5">
        {member.name}
      </span>
      <span className="w-full font-sans text-sky-200 text-[11px] sm:text-xs font-medium text-center mt-0.5 leading-snug max-w-[230px] break-words px-0.5">
        {member.role}
      </span>
      <span className="w-full font-sans text-white/75 text-[10px] sm:text-[11px] text-center mt-0.5 leading-snug max-w-[230px] break-words px-0.5">
        {member.detail}
      </span>
    </div>
  );
}

function HierarchyConnector({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center my-2 sm:my-3" aria-hidden="true">
      <div className="w-[2px] h-5 sm:h-7 bg-sky-300/60" />
      {label && (
        <span className="px-3 py-0.5 rounded-full bg-white/10 border border-white/20 font-sans text-[10px] sm:text-[11px] tracking-wider uppercase text-sky-200">
          {label}
        </span>
      )}
      <div className="w-[2px] h-4 sm:h-6 bg-sky-300/60" />
    </div>
  );
}

function DepartmentUnit({
  ambassador,
  classReps,
  label,
}: {
  ambassador: SbaMember;
  classReps: SbaMember[];
  label?: string;
}) {
  return (
    <div className="w-full flex flex-col items-center rounded-2xl border border-white/15 bg-black/25 p-4 sm:p-6">
      {label && (
        <span className="mb-4 px-4 py-1 rounded-full bg-sky-400/20 border border-sky-300/35 font-calsans text-sky-100 text-sm sm:text-base tracking-wide">
          {label}
        </span>
      )}

      <SbaMemberCard member={ambassador} size="sub" />

      {classReps.length > 0 && (
        <>
          <HierarchyConnector label="Class Representatives" />
          <div className="w-full max-w-4xl border-t border-sky-300/40 pt-5 flex flex-wrap justify-center gap-3 sm:gap-5">
            {classReps.map((rep) => (
              <SbaMemberCard key={rep.id} member={rep} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function SbaPageContent({
  head,
  coordinators,
  subSbas,
  departments,
}: SbaPageContentProps) {
  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 lg:pt-10 pb-12 sm:pb-16 lg:pb-20 flex flex-col items-center gap-8 sm:gap-10">
      {/* Page Heading */}
      <div className="w-full flex flex-col items-center justify-center text-center">
        <h1 className="font-calsans text-black text-3xl sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[74px] font-normal leading-none tracking-tight select-none">
          Student Branch Ambassadors
        </h1>
        <p className="mt-3 text-neutral-700 text-sm sm:text-base font-sans max-w-2xl">
          The IEEE SB SJCET Palai Student Branch Ambassador (SBA) network bridging
          students across every department and class.
        </p>

        {/* Department Jump Links */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <a
            href="#sba-leadership"
            className="px-3.5 py-1 rounded-full font-calsans text-xs sm:text-sm bg-[#0066AF] text-white border border-[#0066AF] shadow-sm hover:opacity-90 transition-opacity"
          >
            SBA Leadership
          </a>
          {departments.map((dept) => (
            <a
              key={dept.id}
              href={`#${dept.id}`}
              className="px-3.5 py-1 rounded-full font-calsans text-xs sm:text-sm bg-white text-black border border-black/15 hover:border-[#0066AF] hover:text-[#0066AF] transition-colors"
            >
              {dept.title.replace(" Department", "")}
            </a>
          ))}
        </div>
      </div>

      {/* Tier 1 & Tier 2: SBA & Sub-SBA Hierarchy */}
      <section id="sba-leadership" className="w-full flex justify-center scroll-mt-24">
        <div
          className="w-full rounded-[20px] sm:rounded-[28px] p-4 sm:p-7 lg:p-9 flex flex-col items-center shadow-xl"
          style={{
            background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
          }}
        >
          <div
            className="w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[480px] min-h-[46px] sm:min-h-[60px] rounded-[14px] sm:rounded-[20px] flex items-center justify-center px-5 py-2.5 shadow-md"
            style={{
              background: "linear-gradient(0deg, #0066AF -31%, #010102 100%)",
            }}
          >
            <h2 className="font-calsans text-white text-base sm:text-xl lg:text-[26px] font-normal leading-tight tracking-wide text-center select-none">
              SBA Leadership Hierarchy
            </h2>
          </div>

          {/* Tier 1: SBA */}
          <div className="mt-6 sm:mt-8 flex justify-center w-full">
            <SbaMemberCard member={head} size="featured" />
          </div>

          {coordinators.length > 0 && (
            <>
              <HierarchyConnector label="Operations & Program Coordinators" />
              <div className="w-full max-w-4xl border-t border-sky-300/40 pt-6 flex flex-wrap justify-center gap-4 sm:gap-7">
                {coordinators.map((coord) => (
                  <SbaMemberCard key={coord.id} member={coord} size="sub" />
                ))}
              </div>
            </>
          )}

          <HierarchyConnector label="Sub Student Branch Ambassadors" />

          {/* Tier 2: Sub-SBAs */}
          <div className="w-full max-w-4xl border-t border-sky-300/40 pt-6 flex flex-wrap justify-center gap-4 sm:gap-7">
            {subSbas.map((sub) => (
              <SbaMemberCard key={sub.id} member={sub} size="sub" />
            ))}
          </div>
        </div>
      </section>

      {/* Tier 3 & Tier 4: Department Sections */}
      {departments.map((dept) => (
        <section
          key={dept.id}
          id={dept.id}
          className="w-full flex justify-center scroll-mt-24"
        >
          <div
            className="w-full rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 lg:p-8 flex flex-col items-center shadow-xl"
            style={{
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Department Header Pill */}
            <div
              className="w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[480px] min-h-[46px] sm:min-h-[60px] rounded-[14px] sm:rounded-[20px] flex flex-col items-center justify-center px-5 py-2.5 shadow-md"
              style={{
                background: "linear-gradient(0deg, #0066AF -31%, #010102 100%)",
              }}
            >
              <h2 className="font-calsans text-white text-base sm:text-xl lg:text-[26px] font-normal leading-tight tracking-wide text-center select-none">
                {dept.title}
              </h2>
            </div>

            <span className="mt-3 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 font-sans text-xs sm:text-sm text-sky-100 text-center">
              Sub-SBA Lead: <strong className="font-semibold text-white">{dept.subSbaName}</strong>
            </span>

            <div className="w-full mt-6 flex flex-col gap-6">
              {dept.batches ? (
                dept.batches.map((batch) => (
                  <DepartmentUnit
                    key={batch.id}
                    label={batch.label}
                    ambassador={batch.ambassador}
                    classReps={batch.classReps}
                  />
                ))
              ) : dept.ambassador ? (
                <DepartmentUnit
                  ambassador={dept.ambassador}
                  classReps={dept.classReps ?? []}
                />
              ) : null}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
