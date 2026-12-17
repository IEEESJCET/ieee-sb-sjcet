"use client";

import React, { useState } from "react";
import { Play, Users, Award, Rocket } from "lucide-react";

const YOUTUBE_ID = "d6iTBY9YSrA";

export default function AboutSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="about" className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 pt-6 pb-12 sm:pb-16 lg:pb-20 flex flex-col items-center">
      {/* Title: About Our Student Branch */}
      <div className="w-full flex flex-col items-center justify-center mb-6 sm:mb-8 lg:mb-10 text-center">
        <h2 className="font-calsans text-black text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-normal leading-tight select-none">
          About Our Student Branch
        </h2>
        <div className="h-1 w-20 bg-sky-600 rounded-full mt-3" />
      </div>

      {/* Outer Gradient Container */}
      <div
        className="w-full min-h-[340px] sm:min-h-[440px] lg:min-h-[480px] rounded-[22px] sm:rounded-[32px] lg:rounded-[40px] flex flex-col lg:flex-row items-center justify-between p-4 sm:p-8 lg:p-12 gap-6 sm:gap-8 lg:gap-12 shadow-md transition-all"
        style={{
          border: "3.307px solid #000000",
          background: "linear-gradient(105deg, #0066AF 0.98%, #002B49 100%)",
        }}
      >
        {/* Left Item: YouTube Embed Card */}
        <div
          className="w-full max-w-full sm:max-w-[440px] lg:max-w-[460px] aspect-video rounded-[14px] sm:rounded-[20px] lg:rounded-[22px] bg-black relative overflow-hidden shadow-lg shrink-0 group"
          style={{ border: "2.48px solid #FFFFFF" }}
        >
          {playing ? (
            /* ── Active: real YouTube iframe ── */
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1`}
              title="IEEE SB SJCET – Branch Story"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            /* ── Idle: thumbnail + play button ── */
            <>
              {/* YouTube high-res thumbnail */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://img.youtube.com/vi/${YOUTUBE_ID}/maxresdefault.jpg`}
                alt="IEEE SB SJCET – Branch Story"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30 transition-opacity group-hover:opacity-60" />

              {/* Play button */}
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play IEEE SB SJCET branch story video"
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 text-sky-800 flex items-center justify-center shadow-xl backdrop-blur-sm group-hover:scale-110 group-hover:bg-white transition-all duration-300">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-sky-800 ml-1 text-sky-800" />
                </div>
              </button>

              {/* YouTube badge */}
              <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded text-white text-xs font-semibold pointer-events-none flex items-center gap-1.5">
                <svg className="w-4 h-3 fill-red-500" viewBox="0 0 24 17" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.5 2.5S23.2.6 22.4.8C21.5 0 20.5 0 20.5 0H3.5S2.5 0 1.6.8C.8.6.5 2.5.5 2.5S0 4.6 0 6.8v2.4C0 11.4.5 13.5.5 13.5s.3 1.9 1.1 2.7c.9.9 2.1.9 2.6.9C5.6 17 12 17 12 17s6.4 0 7.8-.1c.5 0 1.7 0 2.6-.9.8-.8 1.1-2.7 1.1-2.7S24 11.4 24 9.2V6.8c0-2.2-.5-4.3-.5-4.3zM9.5 11.5v-7l6.5 3.5-6.5 3.5z"/>
                </svg>
                YouTube
              </div>
            </>
          )}
        </div>

        {/* Right Item: Content & Stats */}
        <div className="w-full lg:flex-1 flex flex-col items-center lg:items-start text-center lg:text-left text-white max-w-[560px]">
          {/* Subheading */}
          <h3 className="font-calsans text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] font-normal leading-tight text-sky-200 tracking-tight">
            Where Ideas Turn Into Impact!
          </h3>

          {/* Description */}
          <p className="mt-4 text-white/95 text-sm sm:text-base lg:text-[17px] leading-relaxed font-sans">
            IEEE SB SJCET is a dynamic student community that brings together passionate minds from diverse fields to explore technology, innovation, and professional development. Over the years, it has grown into a platform where students learn beyond the classroom, exchange ideas, build meaningful connections, and discover new possibilities.
          </p>

          {/* Stats */}
          <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/15 w-full grid grid-cols-3 gap-1.5 sm:gap-3 text-center">
            <div className="flex flex-col items-center px-1">
              <div className="flex items-center gap-1 text-sky-300 mb-0.5 sm:mb-1">
                <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="font-calsans text-base sm:text-xl text-white">500+</span>
              </div>
              <span className="text-white/80 text-[11px] sm:text-sm leading-tight">Members</span>
            </div>

            <div className="flex flex-col items-center border-x border-white/15 px-1">
              <div className="flex items-center gap-1 text-sky-300 mb-0.5 sm:mb-1">
                <Rocket className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="font-calsans text-base sm:text-xl text-white">7+</span>
              </div>
              <span className="text-white/80 text-[11px] sm:text-sm leading-tight">Societies</span>
            </div>

            <div className="flex flex-col items-center px-1">
              <div className="flex items-center gap-1 text-sky-300 mb-0.5 sm:mb-1">
                <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="font-calsans text-base sm:text-xl text-white">50+</span>
              </div>
              <span className="text-white/80 text-[11px] sm:text-sm leading-tight">Events / Year</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}