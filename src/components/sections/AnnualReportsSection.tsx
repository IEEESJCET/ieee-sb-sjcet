import React from "react";
import Link from "next/link";
import {
  FileText,
  Download,
  Sparkles,
  ArrowRight,
  Newspaper,
  ExternalLink,
} from "lucide-react";
import { ANNUAL_REPORTS } from "@/config/annual-reports";
import { LATEST_NEWSLETTER } from "@/config/newsletter";

export default function AnnualReportsSection() {
  const latestReport = ANNUAL_REPORTS[0];

  return (
    <section
      id="annual-reports"
      className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14 lg:py-18"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* First Half: Latest Annual Report */}
        <div
          className="w-full rounded-[20px] sm:rounded-[24px] lg:rounded-[26px] flex flex-col items-center justify-between p-4 sm:p-8 lg:p-10 shadow-xl transition-all"
          style={{
            border: "3.005px solid #000000",
            background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
          }}
        >
          {/* Top Badge: Annual Reports */}
          <div
            className="w-full max-w-[280px] sm:max-w-[320px] h-[50px] sm:h-[60px] rounded-[16px] sm:rounded-[20px] flex items-center justify-center px-4 shadow-md shrink-0"
            style={{
              background: "linear-gradient(91deg, #0066AF -141.01%, #002B49 99.28%)",
            }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300" />
              <h2 className="font-calsans text-white text-lg sm:text-2xl font-normal leading-none tracking-wide text-center select-none">
                Annual Reports
              </h2>
            </div>
          </div>

          {/* Center Content */}
          <div className="w-full flex flex-col items-center text-center py-4 sm:py-6 flex-1 justify-between">
            <div>
              <h3 className="font-calsans text-white text-2xl sm:text-3xl font-normal leading-tight tracking-tight">
                Documenting Our Progress!
              </h3>
              <p className="mt-3 text-white/90 text-sm sm:text-base leading-relaxed font-sans max-w-md">
                Explore the latest annual overview of IEEE SB SJCET&apos;s key events, initiatives, achievements, and milestones.
              </p>
            </div>

            {/* Latest Report Card */}
            <div className="mt-6 w-full max-w-xs rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 flex flex-col items-center text-white hover:bg-white/15 transition-all group">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5 text-sky-300" />
              </div>
              <span className="font-calsans text-lg sm:text-xl text-white font-normal">
                {latestReport.year}
              </span>
              <span className="text-white/75 text-xs sm:text-sm mt-0.5 font-sans">
                {latestReport.title}
                {latestReport.size ? ` (${latestReport.size})` : ""}
              </span>
              {latestReport.fileUrl && (
                <a
                  href={latestReport.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-900 text-xs sm:text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
                >
                  <Download className="w-4 h-4 text-sky-700" />
                  <span>View Latest Report</span>
                </a>
              )}
            </div>

            {/* Read More -> /annual-reports */}
            <Link
              href="/annual-reports"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/40 bg-white/10 text-white text-sm font-semibold hover:bg-white hover:text-black transition-all"
            >
              <span>Read More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Second Half: Latest Newsletter */}
        <div
          className="w-full rounded-[20px] sm:rounded-[24px] lg:rounded-[26px] flex flex-col items-center justify-between p-4 sm:p-8 lg:p-10 shadow-xl transition-all"
          style={{
            border: "3.005px solid #000000",
            background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
          }}
        >
          {/* Top Badge: Newsletter */}
          <div
            className="w-full max-w-[280px] sm:max-w-[320px] h-[50px] sm:h-[60px] rounded-[16px] sm:rounded-[20px] flex items-center justify-center px-4 shadow-md shrink-0"
            style={{
              background: "linear-gradient(91deg, #0066AF -141.01%, #002B49 99.28%)",
            }}
          >
            <div className="flex items-center gap-2">
              <Newspaper className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300" />
              <h2 className="font-calsans text-white text-lg sm:text-2xl font-normal leading-none tracking-wide text-center select-none">
                Newsletter
              </h2>
            </div>
          </div>

          {/* Center Content */}
          <div className="w-full flex flex-col items-center text-center py-4 sm:py-6 flex-1 justify-between">
            <div>
              <h3 className="font-calsans text-white text-2xl sm:text-3xl font-normal leading-tight tracking-tight">
                Stories &amp; Highlights!
              </h3>
              <p className="mt-3 text-white/90 text-sm sm:text-base leading-relaxed font-sans max-w-md">
                Read the latest edition of the IEEE SB SJCET newsletter featuring student voices, tech insights, and campus updates.
              </p>
            </div>

            {/* Latest Newsletter Card */}
            <div className="mt-6 w-full max-w-xs rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 flex flex-col items-center text-white hover:bg-white/15 transition-all group">
              <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Newspaper className="w-5 h-5 text-sky-300" />
              </div>
              <span className="font-calsans text-lg sm:text-xl text-white font-normal">
                {LATEST_NEWSLETTER.edition || "Latest Edition"}
              </span>
              <span className="text-white/75 text-xs sm:text-sm mt-0.5 font-sans">
                {LATEST_NEWSLETTER.title}
              </span>
              {LATEST_NEWSLETTER.fileUrl && (
                <a
                  href={LATEST_NEWSLETTER.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-900 text-xs sm:text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
                >
                  <ExternalLink className="w-4 h-4 text-sky-700" />
                  <span>View Newsletter</span>
                </a>
              )}
            </div>

            {/* Read More -> /newsletter */}
            <Link
              href="/newsletter"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/40 bg-white/10 text-white text-sm font-semibold hover:bg-white hover:text-black transition-all"
            >
              <span>Read More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
