"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, X } from "lucide-react";
import type { EventItem } from "@/config/events";
import { getSocietiesBySlugs } from "@/config/societies";

interface EventDetailsModalProps {
  event: EventItem | null;
  onClose: () => void;
}

export default function EventDetailsModal({
  event,
  onClose,
}: EventDetailsModalProps) {
  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const societies = getSocietiesBySlugs(event.societies);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl bg-gradient-to-br from-black via-[#001f3f] to-[#0066AF] border border-white/20 shadow-2xl text-white grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close event details"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/75 text-white hover:bg-black flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Poster Image */}
        <div className="relative w-full aspect-[4/3] sm:aspect-square md:aspect-auto md:min-h-[384px] md:h-full bg-[#060a1f] shrink-0">
          {event.image ? (
            <Image
              src={event.image}
              alt={event.alt || event.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 384px"
              className="object-contain object-center"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 text-center text-white/70 font-calsans text-lg">
              {event.title}
            </div>
          )}
        </div>

        {/* Content Details */}
        <div className="p-5 sm:p-8 flex flex-col justify-center gap-2.5 sm:gap-3 text-left">
          {event.subtitle && (
            <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-white/15 border border-white/20 text-sky-200 text-xs font-sans font-medium">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>{event.subtitle}</span>
            </span>
          )}

          <h2 className="font-calsans text-xl sm:text-3xl text-white font-normal leading-tight">
            {event.title}
          </h2>

          {event.eventType && (
            <p className="font-calsans text-sm sm:text-lg text-sky-200 leading-snug">
              {event.eventType}
            </p>
          )}

          {societies.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {societies.map((society) => (
                <Link
                  key={society.slug}
                  href={`/societies/${society.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 px-2.5 py-1 transition-colors"
                >
                  <span className="inline-flex items-center justify-center rounded-full bg-white px-1.5 py-0.5 shrink-0">
                    <Image
                      src={society.logo}
                      alt=""
                      width={society.logoWidth}
                      height={society.logoHeight}
                      unoptimized
                      className="h-3.5 w-auto max-w-[40px] object-contain"
                    />
                  </span>
                  <span className="font-sans text-xs font-medium text-white">
                    {society.name}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                </Link>
              ))}
            </div>
          )}

          <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed mt-1 whitespace-pre-line">
            {event.description}
          </p>
        </div>
      </div>
    </div>
  );
}
