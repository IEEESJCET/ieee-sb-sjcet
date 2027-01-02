import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bell, Calendar, Sparkles } from "lucide-react";
import { ORDERED_EVENTS, type EventItem } from "@/config/events";
import { getSocietiesBySlugs } from "@/config/societies";

interface NotificationSectionProps {
  latestEvent?: EventItem;
}

export default function NotificationSection({
  latestEvent = ORDERED_EVENTS[0],
}: NotificationSectionProps) {
  const societies = getSocietiesBySlugs(latestEvent.societies);

  return (
    <section id="notifications" className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-16 flex justify-center">
      {/* Outer Notification Box */}
      <div
        className="w-full rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white flex flex-col items-center overflow-hidden transition-all duration-300 shadow-sm"
        style={{
          border: "3.323px solid #000000",
        }}
      >
        {/* Top Header Area: "Notifications" */}
        <div
          className="w-full flex items-center justify-center py-3 sm:py-5 lg:py-6 border-b"
          style={{
            borderBottom: "3.323px solid #000000",
          }}
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <Bell className="w-5 h-5 sm:w-8 sm:h-8 text-black" />
            <h2 className="font-calsans text-black text-2xl sm:text-3xl lg:text-[40px] font-normal leading-normal text-center select-none">
              Notifications
            </h2>
          </div>
        </div>

        {/* Content Area with Inner Gradient Box */}
        <div className="w-full p-3 sm:p-6 lg:p-7 flex items-center justify-center">
          <div
            className="w-full min-h-[340px] sm:min-h-[440px] lg:min-h-[460px] rounded-[18px] sm:rounded-[22px] lg:rounded-[26px] flex flex-col lg:flex-row items-center justify-center lg:justify-between p-4 sm:p-8 lg:p-12 gap-5 sm:gap-8 lg:gap-12"
            style={{
              border: "0.96px solid #000000",
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Left Item: Latest Event Poster */}
            <Link
              href="/events"
              aria-label={`View ${latestEvent.title} in Events`}
              className="w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[340px] aspect-square rounded-[16px] sm:rounded-[22px] lg:rounded-[26px] bg-[#060a1f] relative overflow-hidden shadow-md shrink-0 group block"
              style={{
                border: "3.378px solid #000000",
              }}
            >
              {latestEvent.image ? (
                <Image
                  src={latestEvent.image}
                  alt={latestEvent.alt || latestEvent.title}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 768px) 260px, 340px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center text-white font-calsans text-lg">
                  {latestEvent.title}
                </div>
              )}
            </Link>

            {/* Right Item: Latest Event Update Details */}
            <div className="w-full lg:flex-1 flex flex-col items-center lg:items-start text-center lg:text-left text-white max-w-[560px]">
              {/* Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-3 sm:mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sky-200 text-xs sm:text-sm font-medium">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Latest Event Update</span>
                </span>
                {latestEvent.subtitle && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs font-sans font-medium">
                    <Calendar className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    <span>{latestEvent.subtitle}</span>
                  </span>
                )}
              </div>

              {/* Latest Event Title */}
              <h3 className="font-calsans text-white text-2xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-normal leading-tight tracking-tight">
                {latestEvent.title}
              </h3>

              {/* Event Type / Speaker */}
              {latestEvent.eventType && (
                <p className="mt-2 font-calsans text-base sm:text-xl text-sky-200 leading-snug">
                  {latestEvent.eventType}
                </p>
              )}

              {/* Description */}
              <p className="mt-3 text-white/90 text-sm sm:text-base leading-relaxed font-sans whitespace-pre-line">
                {latestEvent.description}
              </p>

              {/* Organizing Society Pills */}
              {societies.length > 0 && (
                <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  {societies.map((society) => (
                    <Link
                      key={society.slug}
                      href={`/societies/${society.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 px-2.5 py-1 transition-colors"
                    >
                      <span className="inline-flex items-center justify-center rounded-full bg-white px-1.5 py-0.5 shrink-0">
                        <Image
                          src={society.logo}
                          alt=""
                          width={society.logoWidth}
                          height={society.logoHeight}
                          unoptimized
                          className="h-3.5 w-auto max-w-[38px] object-contain"
                        />
                      </span>
                      <span className="font-sans text-xs font-medium text-white">
                        {society.shortName}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                    </Link>
                  ))}
                </div>
              )}

              {/* CTA Link */}
              <div className="mt-5 sm:mt-7">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-neutral-900 text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
                >
                  <Calendar className="w-4 h-4 text-sky-700" />
                  <span>View All Events</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}