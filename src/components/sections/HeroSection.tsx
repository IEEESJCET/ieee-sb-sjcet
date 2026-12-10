"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { GalleryItem } from "@/config/gallery";

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

const HERO_IMAGES: HeroSlide[] = [
  {
    src: "/images/hero-tesseract.webp",
    alt: "TESSERACT 9.0 - IEEE SB SJCET Student Community",
    caption: "TESSERACT 9.0 • IEEE SB SJCET",
  },
  {
    src: "/images/hero-akcomsocsc.webp",
    alt: "AKCOMSOCSC - All Kerala ComSoc Student Convention",
    caption: "AKCOMSOCSC • IEEE ComSoc Convention",
  },
];

interface HeroSectionProps {
  galleryItems?: GalleryItem[];
}

export default function HeroSection({ galleryItems = [] }: HeroSectionProps) {
  const [liveGalleryItems, setLiveGalleryItems] = useState<GalleryItem[]>(galleryItems);

  useEffect(() => {
    if (galleryItems.length > 0) {
      setLiveGalleryItems(galleryItems);
    }
  }, [galleryItems]);

  useEffect(() => {
    if (galleryItems.length > 0) return;

    let active = true;
    fetch("/api/gallery", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.items) && data.items.length > 0) {
          setLiveGalleryItems(data.items);
        }
      })
      .catch(() => {
        // Keep server-provided items on transient fetch error
      });

    return () => {
      active = false;
    };
  }, [galleryItems.length]);

  const slides = useMemo(() => {
    if (liveGalleryItems.length === 0) {
      return HERO_IMAGES;
    }

    return liveGalleryItems.map((item) => ({
      src: item.image,
      alt: item.alt,
      caption: item.title || "IEEE SB SJCET • Gallery",
    }));
  }, [liveGalleryItems]);

  const [activeImage, setActiveImage] = useState(0);
  const safeActiveIndex = slides.length > 0 ? activeImage % slides.length : 0;

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setTimeout(() => {
      setActiveImage((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearTimeout(timer);
  }, [safeActiveIndex, slides.length]);

  const swapImage = () => {
    if (slides.length <= 1) return;
    setActiveImage((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col justify-center min-h-[calc(100vh-70px)] lg:min-h-[calc(100vh-88px)] py-8 sm:py-12 lg:py-14">
      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 my-auto">
        {/* Left Column: Heading, Description & Action Buttons */}
        <div className="w-full lg:w-auto flex flex-col items-center lg:items-start text-center lg:text-left shrink-0 max-w-[500px] xl:max-w-[520px]">
          {/* Subtle Branch Badge */}
          <div className="inline-flex items-center text-sky-800 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            <span>St. Joseph&apos;s College of Engineering and Technology</span>
          </div>

          {/* Main Title: IEEE SB SJCET */}
          <h1 className="font-calsans text-black text-3xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-normal leading-[1.1] max-w-[500px]">
            IEEE SB SJCET
          </h1>

          {/* Description from User Prompt 1. About */}
          <p className="mt-4 sm:mt-5 text-neutral-700 text-base sm:text-lg lg:text-[19px] leading-relaxed font-sans max-w-[500px]">
            A leading student community, IEEE SB SJCET brings together students from diverse fields to explore technology, innovation, and professional development, creating opportunities to learn, collaborate, and grow.
          </p>

          {/* Call to Actions */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
            <a
              href="https://www.ieee.org/membership/join/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white text-sm sm:text-base font-semibold hover:bg-neutral-800 transition-all shadow-sm hover:shadow"
            >
              <span>Join IEEE</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="#about"
              className="inline-flex items-center px-6 py-3 rounded-full border border-neutral-300 text-neutral-800 text-sm sm:text-base font-semibold hover:bg-neutral-50 transition-colors"
            >
              Discover More
            </Link>
          </div>
        </div>

        {/* Right Column: Clickable Swapping Hero Image Card */}
        <div className="w-full flex-1 max-w-[740px] xl:max-w-[780px] flex items-center justify-center">
          <div
            role="button"
            tabIndex={0}
            onClick={swapImage}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                swapImage();
              }
            }}
            aria-label="Click to swap image"
            className="w-full aspect-[1137/723] max-h-[480px] lg:max-h-[500px] xl:max-h-[520px] rounded-[18px] sm:rounded-[22px] lg:rounded-[26px] border-[0.96px] border-black bg-white overflow-hidden relative shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer select-none"
            style={{
              borderWidth: "0.96px",
              borderColor: "#000000",
            }}
          >
            {/* Layered Photos with Smooth Crossfade Transition */}
            {slides.map((img, idx) => (
              <div
                key={`${img.src}-${idx}`}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  safeActiveIndex === idx
                    ? "opacity-100 z-10 pointer-events-auto"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  unoptimized={img.src.startsWith("/gallery/") || img.src.startsWith("/images/gallery/") || img.src.startsWith("/api/")}
                  priority={idx === 0}
                  loading={idx === 0 ? undefined : "eager"}
                  sizes="(max-width: 768px) 100vw, 780px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}

            {/* Gradient Overlays for Badges & Depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-20 pointer-events-none" />

            {/* Bottom-Left: Dynamic Caption Badge */}
            <div className="absolute bottom-3 left-4 sm:bottom-4 sm:left-5 text-white z-30 pointer-events-none max-w-[60%]">
              <span className="inline-block truncate max-w-full font-calsans text-xs sm:text-sm tracking-wide bg-black/65 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 shadow-sm">
                {slides[safeActiveIndex].caption}
              </span>
            </div>

            {/* Bottom-Right: Interactive Dots */}
            <div className="absolute bottom-3 right-4 sm:bottom-4 sm:right-5 z-30 flex flex-wrap justify-end items-center gap-1.5 max-w-[38%] sm:max-w-[50%] bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/20">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImage(idx);
                  }}
                  aria-label={`Go to image ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    safeActiveIndex === idx
                      ? "w-5 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}