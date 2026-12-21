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
      className="w-full min-w-0 rounded-[14px] sm:rounded-[18px] lg:rounded-[20px] p-1.5 sm:p-2 lg:p-2.5 flex flex-col items-center justify-between shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:scale-[1.01] cursor-pointer"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
      }}
    >
      {/* Inner Photo Container */}
      <div className="relative w-full aspect-[4/3] rounded-[10px] sm:rounded-[14px] lg:rounded-[16px] bg-white flex items-center justify-center shadow-sm overflow-hidden shrink-0">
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
        <div className="w-full flex-1 flex items-center justify-center text-center px-2 pt-2 pb-1">
          <p className="font-calsans text-white text-xs sm:text-sm md:text-base font-normal leading-snug tracking-tight text-center select-none break-words">
            {item.title}
          </p>
        </div>
      )}
    </article>
  );
}
