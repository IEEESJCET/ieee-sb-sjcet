"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import EventCard from "@/components/events/EventCard";
import EventDetailsModal from "@/components/events/EventDetailsModal";
import type { EventItem } from "@/config/events";
import type { SocietyConfig } from "@/config/societies";

interface SocietyEventsSectionProps {
  society: SocietyConfig;
  events: EventItem[];
}

export default function SocietyEventsSection({
  society,
  events,
}: SocietyEventsSectionProps) {
  const [selected, setSelected] = useState<EventItem | null>(null);

  return (
    <section className="w-full max-w-[1440px] flex justify-center">
      <div
        className="w-full rounded-[22px] sm:rounded-[40px] lg:rounded-[48px] p-4 sm:p-8 lg:p-12 flex flex-col items-center shadow-2xl"
        style={{
          background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
        }}
      >
        {/* Top Title: Events */}
        <h2 className="font-calsans text-white text-3xl sm:text-5xl lg:text-6xl font-normal leading-none tracking-wide text-center select-none">
          Events
        </h2>
        <p className="mt-3 text-sky-200/90 text-xs sm:text-sm lg:text-base font-sans text-center max-w-2xl mb-6 sm:mb-10">
          {events.length > 0
            ? `Explore ${events.length} event${events.length === 1 ? "" : "s"} organized by ${society.chapterName}.`
            : `Upcoming and past events organized by ${society.chapterName} will appear here.`}
        </p>

        {events.length > 0 ? (
          <>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-5 w-full max-w-[1320px]">
              {events.map((event) => (
                <div
                  key={event.id}
                  className={`flex min-w-0 ${
                    events.length === 1
                      ? "w-full max-w-[260px]"
                      : "w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.85rem)] lg:w-[calc(25%-0.95rem)] xl:w-[calc(20%-1.02rem)] max-w-[260px]"
                  }`}
                >
                  <EventCard
                    event={event}
                    onSelect={setSelected}
                    variant="onDark"
                    className="h-full"
                  />
                </div>
              ))}
            </div>

            <Link
              href="/events"
              className="mt-8 sm:mt-10 inline-flex items-center gap-2 rounded-full bg-white text-neutral-900 px-5 py-2.5 font-sans text-xs sm:text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
            >
              <Calendar className="w-4 h-4 text-[#0066AF]" />
              <span>View All Branch Events</span>
              <ArrowUpRight className="w-4 h-4 text-[#0066AF]" />
            </Link>
          </>
        ) : (
          <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-8 flex flex-col items-center text-center text-white">
            <div className="rounded-xl bg-white px-4 py-2.5 mb-4 shadow-sm">
              <Image
                src={society.logo}
                alt={society.name}
                width={society.logoWidth}
                height={society.logoHeight}
                unoptimized
                className="h-8 sm:h-10 w-auto object-contain"
              />
            </div>
            <p className="font-calsans text-lg sm:text-xl text-white font-normal">
              No events listed for {society.chapterName} yet
            </p>
            <p className="mt-2 font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
              Check back soon for workshops, talks, and technical sessions from{" "}
              {society.name}, or browse all IEEE SB SJCET events.
            </p>
            <Link
              href="/events"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white text-neutral-900 px-5 py-2 font-sans text-xs sm:text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
            >
              <Calendar className="w-4 h-4 text-[#0066AF]" />
              <span>Browse All Events</span>
            </Link>
          </div>
        )}
      </div>

      <EventDetailsModal event={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
