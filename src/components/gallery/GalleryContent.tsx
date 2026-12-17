"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import GalleryCard from "@/components/gallery/GalleryCard";
import type { GalleryItem } from "@/config/gallery";

interface GalleryContentProps {
  items: GalleryItem[];
}

export default function GalleryContent({ items }: GalleryContentProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem]);

  return (
    <section className="w-full max-w-[1360px] mx-auto px-3.5 sm:px-6 md:px-8 lg:px-12 pt-6 sm:pt-10 lg:pt-14 pb-12 sm:pb-20 lg:pb-28 flex flex-col items-center">
      {/* Title: Gallery */}
      <div className="w-full max-w-[1016px] flex flex-col items-center justify-center mb-6 sm:mb-8 md:mb-10 lg:mb-12 text-center">
        <h1 className="font-calsans text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-none tracking-tight select-none">
          Gallery
        </h1>
        <p className="mt-3 sm:mt-4 text-neutral-700 text-sm sm:text-base lg:text-lg font-sans max-w-2xl">
          Capturing memorable moments, flagship events, and team memories from
          IEEE Student Branch SJCET Palai.
        </p>
      </div>

      {items.length > 0 ? (
        /* Grid: 1 per row on small mobile, 2 on tablet, 3 on desktop */
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-start gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          {items.map((item) => (
            <GalleryCard key={item.id} item={item} onSelect={setSelectedItem} />
          ))}
        </div>
      ) : (
        <div className="w-full max-w-xl rounded-2xl border border-neutral-200 bg-neutral-50 p-8 text-center">
          <p className="font-sans text-neutral-600 text-base sm:text-lg">
            No gallery images found in <code className="font-mono text-sm">public/gallery</code> yet.
          </p>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title || "Gallery image preview"}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90dvh] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden bg-black border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/75 text-white hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full aspect-[4/3] max-h-[70dvh] bg-black shrink-0">
              <Image
                src={selectedItem.image}
                alt={selectedItem.alt || selectedItem.title || "IEEE SB SJCET Gallery Photo"}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
              />
            </div>

            {selectedItem.title && (
              <div className="px-4 py-3 sm:px-5 sm:py-4 bg-gradient-to-r from-black to-[#002B49] text-white text-center overflow-y-auto">
                <p className="font-calsans text-sm sm:text-xl font-normal">
                  {selectedItem.title}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
