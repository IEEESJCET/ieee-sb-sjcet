import React from "react";
import { FileText, Download, Clock } from "lucide-react";
import { ANNUAL_REPORTS, type AnnualReportItem } from "@/config/annual-reports";

interface AnnualReportsContentProps {
  reports?: AnnualReportItem[];
}

export default function AnnualReportsContent({
  reports = ANNUAL_REPORTS,
}: AnnualReportsContentProps) {
  return (
    <section className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 pt-6 sm:pt-10 lg:pt-14 pb-12 sm:pb-20 lg:pb-28 flex flex-col items-center">
      {/* Title */}
      <div className="w-full max-w-[900px] flex flex-col items-center justify-center mb-6 sm:mb-12 text-center">
        <h1 className="font-calsans text-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-none tracking-tight select-none">
          Annual Reports
        </h1>
        <p className="mt-3 sm:mt-4 text-neutral-700 text-sm sm:text-base lg:text-lg font-sans max-w-2xl">
          The annual reports of IEEE SB SJCET provide an overview of each year&apos;s key events, initiatives, achievements, and milestones.
        </p>
      </div>

      {/* Gradient Container */}
      <div
        className="w-full rounded-[20px] sm:rounded-[24px] lg:rounded-[26px] p-4 sm:p-10 lg:p-12 shadow-xl"
        style={{
          border: "3.005px solid #000000",
          background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 w-full">
          {reports.map((report) => (
            <div
              key={report.year}
              className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 flex flex-col items-center text-center text-white hover:bg-white/15 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-sky-300" />
              </div>
              <span className="font-calsans text-lg sm:text-xl text-white font-normal">
                {report.year}
              </span>
              <span className="text-white/75 text-xs sm:text-sm mt-1 font-sans">
                {report.title}
                {report.size ? ` (${report.size})` : ""}
              </span>

              {report.available && report.fileUrl ? (
                <a
                  href={report.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-900 text-xs sm:text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
                >
                  <Download className="w-4 h-4 text-sky-700" />
                  <span>View Report</span>
                </a>
              ) : (
                <div className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 text-white/50 text-xs sm:text-sm font-semibold border border-white/15 cursor-not-allowed select-none">
                  <Clock className="w-4 h-4" />
                  <span>Coming Soon</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
