import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { NewsletterItem } from "@/config/newsletter";

interface NewsletterCardProps {
  newsletter: NewsletterItem;
}

export default function NewsletterCard({ newsletter }: NewsletterCardProps) {
  const cardBody = (
    <>
      {/* Inner White Container (<photo>) */}
      <div className="relative w-full aspect-[455.88/483.61] rounded-[14px] min-[400px]:rounded-[16px] sm:rounded-[22px] md:rounded-[28px] lg:rounded-[34.782px] bg-white flex items-center justify-center shadow-md p-2 sm:p-4 overflow-hidden shrink-0">
        {newsletter.image ? (
          <Image
            src={newsletter.image}
            alt={newsletter.alt || newsletter.title || "Newsletter photo"}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 30vw"
            className="object-cover"
          />
        ) : (
          <span className="font-calsans text-black text-xs min-[380px]:text-sm sm:text-xl md:text-2xl lg:text-3xl xl:text-[34px] font-normal tracking-wide select-none">
            {newsletter.edition || "<photo>"}
          </span>
        )}
      </div>

      {/* Details Container (<evnt name & details>) */}
      <div className="w-full flex-1 flex flex-col items-center justify-center text-center px-1 sm:px-2 pt-2.5 min-[380px]:pt-3 sm:pt-4 md:pt-5 lg:pt-6 pb-0.5 sm:pb-1 min-h-[38px] sm:min-h-[52px] md:min-h-[64px] lg:min-h-[80px] gap-2">
        <p className="font-calsans text-white text-[11px] min-[380px]:text-xs sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-[28px] font-normal leading-tight sm:leading-snug tracking-tight text-center select-none break-words">
          {newsletter.title || "<evnt name & details>"}
        </p>
        {newsletter.fileUrl && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-neutral-900 text-xs font-sans font-semibold shadow-sm">
            <span>View Newsletter</span>
            <ExternalLink className="w-3.5 h-3.5 text-sky-700" />
          </span>
        )}
      </div>
    </>
  );

  const cardClass =
    "w-full rounded-[16px] min-[400px]:rounded-[20px] sm:rounded-[24px] md:rounded-[28px] lg:rounded-[31.125px] p-2.5 min-[380px]:p-3 sm:p-5 md:p-6 lg:p-7 xl:p-8 flex flex-col items-center justify-between shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:scale-[1.01]";

  if (newsletter.fileUrl) {
    return (
      <a
        href={newsletter.fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
        style={{
          background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
        }}
      >
        {cardBody}
      </a>
    );
  }

  return (
    <article
      className={cardClass}
      style={{
        background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
      }}
    >
      {cardBody}
    </article>
  );
}
