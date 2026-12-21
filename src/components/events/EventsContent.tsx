"use client";

import { useState } from "react";
import EventCard from "@/components/events/EventCard";
import EventDetailsModal from "@/components/events/EventDetailsModal";
import { ORDERED_EVENTS, type EventItem } from "@/config/events";

interface EventsContentProps {
  items?: EventItem[];
}

export default function EventsContent({
  items = ORDERED_EVENTS,
}: EventsContentProps) {
  const [selected, setSelected] = useState<EventItem | null>(null);

  return (
    <section className="w-full max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-14 pb-12 sm:pb-20 lg:pb-28 flex flex-col items-center">
      {/* Title: Events */}
      <div className="w-full max-w-[1016px] flex flex-col items-center justify-center mb-6 sm:mb-8 text-center">
        <h1 className="font-calsans text-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-none tracking-tight select-none">
          Events
        </h1>
        <p className="mt-3 sm:mt-4 text-neutral-700 text-sm sm:text-base lg:text-lg font-sans max-w-2xl">
          Explore technical talks, workshops, sessions, and flagship events
          organized by IEEE Student Branch SJCET Palai and its societies.
        </p>
      </div>

      {/* Total Events Count Pill */}
      <div className="w-full flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs sm:text-sm font-semibold border bg-[#0066AF] text-white border-[#0066AF] shadow-sm">
          <span>All Events</span>
          <span className="text-[11px] opacity-80">({items.length})</span>
        </div>
      </div>

      {/* Grid or Empty State */}
      {items.length > 0 ? (
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {items.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onSelect={setSelected}
            />
          ))}
        </div>
      ) : (
        <div className="w-full max-w-lg rounded-2xl border border-black/10 bg-neutral-50 p-8 text-center flex flex-col items-center">
          <p className="font-calsans text-xl text-black">
            No events added yet
          </p>
          <p className="mt-2 font-sans text-sm text-neutral-600">
            Events organized by IEEE Student Branch SJCET Palai will appear here
            once added.
          </p>
        </div>
      )}

      {/* Event Details Modal */}
      <EventDetailsModal event={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
