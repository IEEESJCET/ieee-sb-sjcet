import React from "react";
import Image from "next/image";
import { Play, Sparkles, Users, Award, Rocket } from "lucide-react";

export default function AboutSection() {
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
        className="w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] flex flex-col lg:flex-row items-center justify-between p-6 sm:p-8 lg:p-12 gap-8 lg:gap-12 shadow-md transition-all"
        style={{
          border: "3.307px solid #000000",
          background: "linear-gradient(105deg, #0066AF 0.98%, #002B49 100%)",
        }}
      >
        {/* Left Item: Video Showcase Card with Play Overlay */}
        <div
          className="w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[460px] aspect-[780.53/557.286] rounded-[16px] sm:rounded-[20px] lg:rounded-[22px] bg-slate-900 relative overflow-hidden shadow-lg shrink-0 group cursor-pointer"
          style={{
            border: "2.48px solid #FFFFFF",
          }}
        >
          <Image
            src="/images/about-sb-video.jpg"
            alt="IEEE SB SJCET - Where Ideas Turn Into Impact"
            fill
            sizes="(max-width: 768px) 320px, 460px"
            className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
          />
          {/* Subtle Dark Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30 transition-opacity group-hover:opacity-60" />

          {/* Central Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 text-sky-800 flex items-center justify-center shadow-xl backdrop-blur-sm group-hover:scale-110 group-hover:bg-white transition-all">
              <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-sky-800 ml-1 text-sky-800" />
            </div>
          </div>

          {/* Video Metadata Badges */}
          <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium border border-white/20 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-sky-300" />
            <span>Branch Story</span>
          </div>

          <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded text-white text-xs font-mono">
            02:45
          </div>
        </div>

        {/* Right Item: Content & Stats */}
        <div className="w-full lg:flex-1 flex flex-col items-center lg:items-start text-center lg:text-left text-white max-w-[560px]">
          {/* Subheading: Where Ideas Turn Into Impact! */}
          <h3 className="font-calsans text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] font-normal leading-tight text-sky-200 tracking-tight">
            Where Ideas Turn Into Impact!
          </h3>

          {/* Description from User Prompt 3 */}
          <p className="mt-4 text-white/95 text-sm sm:text-base lg:text-[17px] leading-relaxed font-sans">
            IEEE SB SJCET is a dynamic student community that brings together passionate minds from diverse fields to explore technology, innovation, and professional development. Over the years, it has grown into a platform where students learn beyond the classroom, exchange ideas, build meaningful connections, and discover new possibilities.
          </p>

          {/* Highlights / Badges */}
          <div className="mt-6 pt-5 border-t border-white/15 w-full grid grid-cols-3 gap-3 text-center">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-sky-300 mb-1">
                <Users className="w-4 h-4" />
                <span className="font-calsans text-lg sm:text-xl text-white">500+</span>
              </div>
              <span className="text-white/80 text-xs sm:text-sm">Members</span>
            </div>

            <div className="flex flex-col items-center border-x border-white/15">
              <div className="flex items-center gap-1 text-sky-300 mb-1">
                <Rocket className="w-4 h-4" />
                <span className="font-calsans text-lg sm:text-xl text-white">7+</span>
              </div>
              <span className="text-white/80 text-xs sm:text-sm">Societies</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-sky-300 mb-1">
                <Award className="w-4 h-4" />
                <span className="font-calsans text-lg sm:text-xl text-white">50+</span>
              </div>
              <span className="text-white/80 text-xs sm:text-sm">Events / Year</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}