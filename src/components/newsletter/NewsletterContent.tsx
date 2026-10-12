import React from "react";
import NewsletterCard from "@/components/newsletter/NewsletterCard";
import { NEWSLETTERS, type NewsletterItem } from "@/config/newsletter";

interface NewsletterContentProps {
  newsletters?: NewsletterItem[];
}

export default function NewsletterContent({
  newsletters = NEWSLETTERS,
}: NewsletterContentProps) {
  return (
    <section className="w-full max-w-[1360px] mx-auto px-3.5 sm:px-6 md:px-8 lg:px-12 pt-6 sm:pt-10 lg:pt-14 pb-16 sm:pb-20 lg:pb-28 flex flex-col items-center">
      {/* Title: Newsletter */}
      <div className="w-full max-w-[1016px] flex items-center justify-center mb-8 sm:mb-12 md:mb-14 lg:mb-16 text-center">
        <h1 className="font-calsans text-black text-4xl sm:text-6xl md:text-7xl lg:text-[92px] xl:text-[110px] 2xl:text-[120.106px] font-normal leading-none tracking-tight select-none">
          Newsletter
        </h1>
      </div>

      {/* Grid: 2 per row on mobile, 3 per row on desktop */}
      <div className="w-full grid grid-cols-2 lg:grid-cols-3 gap-3 min-[420px]:gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12">
        {newsletters.map((newsletter) => (
          <NewsletterCard key={newsletter.id} newsletter={newsletter} />
        ))}
      </div>
    </section>
  );
}
