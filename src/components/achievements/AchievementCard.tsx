import React from "react";
import Image from "next/image";
import type { AchievementItem } from "@/config/achievements";

interface AchievementCardProps {
  achievement: AchievementItem;
  onSelect?: (achievement: AchievementItem) => void;
}

export default function AchievementCard({
  achievement,
  onSelect,
}: AchievementCardProps) {
  return (
    <article
      onClick={() => onSelect?.(achievement)}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(achievement);
              }
            }
          : undefined
      }
      className="w-full min-w-0 rounded-[10px] sm:rounded-[12px] lg:rounded-[14px] p-1.5 sm:p-2 lg:p-2.5 flex flex-col items-center justify-between shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:scale-[1.01] cursor-pointer"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
      }}
    >
      {/* Inner Poster Container */}
      <div className="relative w-full aspect-square rounded-[8px] sm:rounded-[10px] lg:rounded-[12px] bg-[#060a1f] flex items-center justify-center shadow-sm overflow-hidden shrink-0">
        {achievement.image ? (
          <Image
            src={achievement.image}
            alt={achievement.alt || achievement.title}
            fill
            unoptimized
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 360px"
            className="object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center p-3 text-center">
            <span className="font-calsans text-black text-xs sm:text-base font-normal leading-snug select-none">
              {achievement.recipient}
            </span>
            <span className="font-sans text-neutral-500 text-[11px] mt-1 select-none">
              Click for details
            </span>
          </div>
        )}
      </div>

      {/* Caption Container */}
      <div className="w-full min-w-0 flex-1 flex flex-col items-center justify-center text-center px-1 sm:px-2 pt-2 pb-1 min-h-[44px] sm:min-h-[52px]">
        <p className="w-full font-calsans text-white text-xs sm:text-sm md:text-[15px] font-normal leading-snug tracking-tight text-center select-none break-words">
          {achievement.recipient}
        </p>
        <p className="w-full font-sans text-sky-200 text-[11px] sm:text-xs leading-snug text-center mt-0.5 line-clamp-2 break-words">
          {achievement.title}
        </p>
      </div>
    </article>
  );
}
