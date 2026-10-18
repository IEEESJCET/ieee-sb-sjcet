import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, Calendar, Sparkles } from "lucide-react";

export default function NotificationSection() {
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
          className="w-full flex items-center justify-center py-4 sm:py-5 lg:py-6 border-b"
          style={{
            borderBottom: "3.323px solid #000000",
          }}
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <Bell className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            <h2 className="font-calsans text-black text-2xl sm:text-3xl lg:text-[40px] font-normal leading-normal text-center select-none">
              Notifications
            </h2>
          </div>
        </div>

        {/* Content Area with Inner Gradient Box */}
        <div className="w-full p-4 sm:p-6 lg:p-7 flex items-center justify-center">
          <div
            className="w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] rounded-[18px] sm:rounded-[22px] lg:rounded-[26px] flex flex-col lg:flex-row items-center justify-center lg:justify-between p-6 sm:p-8 lg:p-12 gap-8 lg:gap-12"
            style={{
              border: "0.96px solid #000000",
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Left Item: Photo Box with Real Image */}
            <div
              className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px] aspect-square rounded-[18px] sm:rounded-[22px] lg:rounded-[26px] bg-white relative overflow-hidden shadow-md shrink-0 group"
              style={{
                border: "3.378px solid #000000",
              }}
            >
              <Image
                src="/images/notification-event.webp"
                alt="Synora - IEEE ComSoc Kerala Chapter and IEEE SB SJCET"
                fill
                priority
                unoptimized
                sizes="(max-width: 768px) 280px, 340px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Synora • Coming Soon</span>
              </div>
            </div>

            {/* Right Item: What's Happening? + User Provided Content */}
            <div className="w-full lg:flex-1 flex flex-col items-center lg:items-start text-center lg:text-left text-white max-w-[560px]">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sky-200 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Stay Informed & Connected</span>
              </div>

              {/* Title: What's Happening? */}
              <h3 className="font-calsans text-white text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-normal leading-tight tracking-tight">
                What’s Happening?
              </h3>

              {/* Description */}
              <p className="mt-3 sm:mt-4 text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed font-sans">
                Discover the latest updates, upcoming events, exciting opportunities, and important announcements from our IEEE community.
              </p>

              {/* Pills / Highlights */}
              <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="px-3 py-1 rounded-full bg-white/15 text-white text-xs sm:text-sm font-medium backdrop-blur-sm border border-white/10">
                  ⚡ Technical Workshops
                </span>
                <span className="px-3 py-1 rounded-full bg-white/15 text-white text-xs sm:text-sm font-medium backdrop-blur-sm border border-white/10">
                  🏆 Hackathons
                </span>
                <span className="px-3 py-1 rounded-full bg-white/15 text-white text-xs sm:text-sm font-medium backdrop-blur-sm border border-white/10">
                  🌐 Global Webinars
                </span>
              </div>

              {/* CTA Link */}
              <div className="mt-6 sm:mt-7">
                <Link
                  href="#events"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-neutral-900 text-sm font-semibold hover:bg-neutral-100 transition-colors shadow-sm"
                >
                  <Calendar className="w-4 h-4 text-sky-700" />
                  <span>View All Announcements</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}