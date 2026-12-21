"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Award, X } from "lucide-react";
import AchievementCard from "@/components/achievements/AchievementCard";
import { ACHIEVEMENTS, type AchievementItem } from "@/config/achievements";

interface AchievementsContentProps {
  achievements?: AchievementItem[];
}

export default function AchievementsContent({
  achievements = ACHIEVEMENTS,
}: AchievementsContentProps) {
  const [selected, setSelected] = useState<AchievementItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  return (
    <section className="w-full max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-14 pb-12 sm:pb-20 lg:pb-28 flex flex-col items-center">
      {/* Title: Achievements */}
      <div className="w-full max-w-[1016px] flex flex-col items-center justify-center mb-6 sm:mb-8 md:mb-10 lg:mb-12 text-center">
        <h1 className="font-calsans text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-none tracking-tight select-none">
          Achievements
        </h1>
        <p className="mt-3 sm:mt-4 text-neutral-700 text-sm sm:text-base lg:text-lg font-sans max-w-2xl">
          Celebrating the remarkable achievements, awards, leadership
          selections, and milestones of IEEE Student Branch SJCET Palai.
        </p>
      </div>

      {/* Grid: 2 per row on mobile, 3 on tablet, 4 on desktop */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
        {achievements.map((achievement) => (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            onSelect={setSelected}
          />
        ))}
      </div>

      {/* Achievement Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.recipient} — ${selected.title}`}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl bg-gradient-to-br from-black via-[#001f3f] to-[#0066AF] border border-white/20 shadow-2xl text-white grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close achievement details"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/75 text-white hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Poster Image */}
            <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-auto md:min-h-[384px] md:h-full bg-[#060a1f] shrink-0">
              {selected.image ? (
                <Image
                  src={selected.image}
                  alt={selected.alt || selected.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-contain md:object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-white/70 font-calsans text-lg">
                  {selected.recipient}
                </div>
              )}
            </div>

            {/* Content Details */}
            <div className="p-5 sm:p-8 flex flex-col justify-center gap-2.5 sm:gap-3 text-left">
              {selected.subtitle && (
                <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-white/15 border border-white/20 text-sky-200 text-xs font-sans font-medium">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>{selected.subtitle}</span>
                </span>
              )}

              <h2 className="font-calsans text-xl sm:text-3xl text-white font-normal leading-tight">
                {selected.recipient}
              </h2>

              <p className="font-calsans text-sm sm:text-lg text-sky-200 leading-snug">
                {selected.title}
              </p>

              <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed mt-1">
                {selected.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
