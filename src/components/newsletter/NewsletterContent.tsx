import React from "react";
import { Newspaper, ExternalLink, Clock } from "lucide-react";
import { NEWSLETTERS, type NewsletterItem } from "@/config/newsletter";

interface NewsletterContentProps {
  newsletters?: NewsletterItem[];
}

export default function NewsletterContent({
  newsletters = NEWSLETTERS,
}: NewsletterContentProps) {
  const gridColsClass =
    newsletters.length === 1
      ? "grid-cols-1 max-w-sm mx-auto"
      : newsletters.length === 2
        ? "grid-cols-1 sm:grid-cols-2 max-w-[680px] mx-auto"
        : newsletters.length === 3
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-[960px] mx-auto"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 pt-6 sm:pt-10 lg:pt-14 pb-12 sm:pb-20 lg:pb-28 flex flex-col items-center">
      {/* Title */}
      <div className="w-full max-w-[900px] flex flex-col items-center justify-center mb-6 sm:mb-12 text-center">
        <h1 className="font-calsans text-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-none tracking-tight select-none">
          Newsletter
        </h1>
        <p className="mt-3 sm:mt-4 text-neutral-700 text-sm sm:text-base lg:text-lg font-sans max-w-2xl">
          Explore the latest editions, stories, highlights, and updates from the IEEE Student Branch SJCET Palai newsletter.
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
        <div className={`grid gap-4 sm:gap-5 w-full ${gridColsClass}`}>
          {newsletters.map((newsletter) => (
            <div
              key={newsletter.id}
              className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 sm:p-6 flex flex-col items-center text-center text-white hover:bg-white/15 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Newspaper className="w-6 h-6 text-sky-300" />
              </div>
              <span className="font-calsans text-lg sm:text-xl text-white font-normal">
                {newsletter.edition || newsletter.title || "Newsletter"}
              </span>
              <span className="text-white/75 text-xs sm:text-sm mt-1 font-sans">
                {newsletter.title || "IEEE SB SJCET Newsletter"}
              </span>

              {newsletter.fileUrl ? (
                <a
                  href={newsletter.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-neutral-900 text-xs sm:text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
                >
                  <ExternalLink className="w-4 h-4 text-sky-700" />
                  <span>View Newsletter</span>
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
