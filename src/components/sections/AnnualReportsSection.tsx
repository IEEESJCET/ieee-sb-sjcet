import React from "react";
import { FileText, Download, Sparkles, Clock } from "lucide-react";

const REPORTS = [
  {
    year: "2025 - 2026",
    title: "Annual Branch Report",
    size: "43.6 MB",
    fileUrl: "https://drive.google.com/file/d/1wFnvhP3ypEfYqg6wdKZbLwaUQxhFQCKl/view?usp=sharing",
    available: true,
  },
  {
    year: "2024 - 2025",
    title: "Annual Branch Report",
    size: null,
    fileUrl: null,
    available: false,
  },
  {
    year: "2023 - 2024",
    title: "Annual Branch Report",
    size: null,
    fileUrl: null,
    available: false,
  },
  {
    year: "2022 - 2023",
    title: "Annual Branch Report",
    size: null,
    fileUrl: "https://drive.google.com/file/d/1m2dDWOqYk8C3B2Ozw-F9x9ndnLN1M3D5/view?usp=sharing",
    available: true,
  },
];

export default function AnnualReportsSection() {
  return (
    <section id="annual-reports" className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14 lg:py-18 flex justify-center">
      {/* Outer Container with vertical gradient */}
      <div
        className="w-full rounded-[20px] sm:rounded-[24px] lg:rounded-[26px] flex flex-col items-center justify-between p-6 sm:p-10 lg:p-12 relative shadow-xl transition-all"
        style={{
          border: "3.005px solid #000000",
          background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
        }}
      >
        {/* Top Badge: "Annual Reports" */}
        <div
          className="w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[420px] h-[50px] sm:h-[64px] lg:h-[74px] rounded-[16px] sm:rounded-[20px] lg:rounded-[24px] flex items-center justify-center px-4 shadow-md shrink-0"
          style={{
            background: "linear-gradient(91deg, #0066AF -141.01%, #002B49 99.28%)",
          }}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300" />
            <h2 className="font-calsans text-white text-lg sm:text-2xl lg:text-[28px] font-normal leading-none tracking-wide text-center select-none">
              Annual Reports
            </h2>
          </div>
        </div>

        {/* Center Content: Tagline and Description */}
        <div className="w-full flex flex-col items-center justify-center text-center py-6 sm:py-8 max-w-3xl">
          <h3 className="font-calsans text-white text-2xl sm:text-3xl lg:text-[40px] font-normal leading-tight tracking-tight">
            Documenting Our Progress!
          </h3>

          <p className="mt-3 sm:mt-4 text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed font-sans max-w-2xl">
            The annual reports of IEEE SB SJCET provide an overview of the year&apos;s key events, initiatives, achievements, and milestones, reflecting the efforts, contributions, and progress of our Student Branch throughout the year.
          </p>

          {/* Report Cards Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-3xl">
            {REPORTS.map((report) => (
              <div
                key={report.year}
                className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 flex flex-col items-center text-white hover:bg-white/15 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <FileText className="w-5 h-5 text-sky-300" />
                </div>
                <span className="font-calsans text-base sm:text-lg text-white font-normal">
                  {report.year}
                </span>
                <span className="text-white/70 text-xs mt-0.5">
                  {report.title}{report.size ? ` (${report.size})` : ""}
                </span>

                {report.available && report.fileUrl ? (
                  <a
                    href={report.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-neutral-900 text-xs font-semibold hover:bg-neutral-100 transition-colors shadow-sm cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-sky-700" />
                    <span>View Report</span>
                  </a>
                ) : (
                  <div className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-white/50 text-xs font-semibold border border-white/15 cursor-not-allowed select-none">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Coming Soon</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom spacing anchor */}
        <div className="h-1 sm:h-2" aria-hidden="true" />
      </div>
    </section>
  );
}