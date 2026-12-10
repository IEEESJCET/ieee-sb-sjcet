import React from "react";
import Image from "next/image";
import type { GalleryItem } from "@/config/gallery";

interface GalleryCardProps {
  item: GalleryItem;
  onSelect?: (item: GalleryItem) => void;
}

export default function GalleryCard({ item, onSelect }: GalleryCardProps) {
  return (
    <article
      onClick={() => onSelect?.(item)}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(item);
              }
            }
          : undefined
      }
      className="w-full rounded-[16px] min-[400px]:rounded-[20px] sm:rounded-[24px] md:rounded-[28px] lg:rounded-[31.125px] p-2.5 min-[380px]:p-3 sm:p-5 md:p-6 lg:p-7 flex flex-col items-center justify-between shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:scale-[1.01] cursor-pointer"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
      }}
    >
      {/* Inner Photo Container */}
      <div className="relative w-full aspect-[4/3] rounded-[14px] min-[400px]:rounded-[16px] sm:rounded-[22px] md:rounded-[26px] bg-white flex items-center justify-center shadow-md overflow-hidden shrink-0">
        <Image
          src={item.image}
          alt={item.alt || item.title || "IEEE SB SJCET Gallery Photo"}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      {/* Caption Container (shown when image has a descriptive title) */}
      {item.title && (
        <div className="w-full flex-1 flex items-center justify-center text-center px-1 sm:px-2 pt-2.5 min-[380px]:pt-3 sm:pt-4 md:pt-5 pb-0.5 sm:pb-1 min-h-[38px] sm:min-h-[52px] md:min-h-[60px]">
          <p className="font-calsans text-white text-xs sm:text-base md:text-lg lg:text-xl font-normal leading-tight sm:leading-snug tracking-tight text-center select-none break-words">
            {item.title}
          </p>
        </div>
      )}
    </article>
  );
}
