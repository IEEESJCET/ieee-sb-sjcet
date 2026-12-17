import React from "react";
import { BookOpen, Users, Compass, TrendingUp, ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    title: "Learn",
    description: "Gain knowledge through technical sessions, workshops, and events.",
    icon: BookOpen,
  },
  {
    title: "Connect",
    description: "Build meaningful connections with students and professionals.",
    icon: Users,
  },
  {
    title: "Explore",
    description: "Discover new technologies, ideas, and opportunities.",
    icon: Compass,
  },
  {
    title: "Grow",
    description: "Develop technical, leadership, and teamwork skills.",
    icon: TrendingUp,
  },
];

export default function WhyJoinSection() {
  return (
    <section id="why-join" className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14 lg:py-18 flex flex-col">
      {/* Title: Why Join IEEE? with gradient text */}
      <div className="w-full mb-5 sm:mb-8 lg:mb-10">
        <h2
          className="font-calsans text-3xl sm:text-5xl lg:text-[64px] xl:text-[76px] font-normal leading-[1.11] select-none"
          style={{
            background: "linear-gradient(180deg, #0066AF 0%, #002B49 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Why Join IEEE?
        </h2>
      </div>

      {/* Main Content Area: Left 4 pillar cards + Right Big Gradient Card */}
      <div className="w-full flex flex-col lg:flex-row items-stretch justify-between gap-5 sm:gap-6 lg:gap-8">
        {/* Left Column: Outer Border enclosing the 4 pillar cards */}
        <div
          className="w-full lg:max-w-[420px] rounded-[20px] sm:rounded-[28px] lg:rounded-[32px] bg-white p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between gap-2.5 sm:gap-4 shrink-0 shadow-sm"
          style={{
            border: "2.704px solid #000000",
          }}
        >
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="w-full rounded-[14px] sm:rounded-[18px] bg-white flex items-center p-3 sm:p-4 gap-3 sm:gap-3.5 transition-all hover:scale-[1.02] hover:shadow-sm"
                style={{
                  border: "2.704px solid #000000",
                }}
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-sky-700" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-calsans text-black text-base sm:text-lg font-normal leading-tight">
                    • {item.title}
                  </h4>
                  <p className="text-neutral-600 text-xs sm:text-sm font-sans mt-0.5 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Outer White Card enclosing the Big Gradient Box */}
        <div
          className="w-full flex-1 rounded-[22px] sm:rounded-[32px] lg:rounded-[38px] bg-white flex items-center justify-center p-2.5 sm:p-4 lg:p-5 shadow-sm"
          style={{
            border: "2.704px solid #000000",
          }}
        >
          {/* Inner Big Gradient Box */}
          <div
            className="w-full h-full min-h-[260px] sm:min-h-[380px] rounded-[16px] sm:rounded-[26px] lg:rounded-[30px] flex flex-col justify-between p-5 sm:p-8 lg:p-12 shadow-inner text-white"
            style={{
              background: "linear-gradient(163deg, #000000 3.53%, #0066AF 84.28%)",
            }}
          >
            <div>
              <span className="font-calsans text-sky-300 text-xs sm:text-base uppercase tracking-wider">
                Shape Your Future
              </span>
              <h3 className="font-calsans text-white text-2xl sm:text-4xl lg:text-[44px] font-normal leading-tight tracking-tight mt-1.5 sm:mt-2">
                Join a Global Community
              </h3>
              <p className="mt-3 sm:mt-6 text-white/95 text-sm sm:text-lg lg:text-xl font-sans leading-relaxed">
                Join a global community to explore emerging technologies, develop valuable skills, connect with students and professionals, and discover opportunities to learn, collaborate, and grow beyond the classroom.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 flex items-center justify-start">
              <a
                href="https://www.ieee.org/membership/join/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-white text-neutral-900 font-semibold text-sm sm:text-base hover:bg-neutral-100 transition-colors shadow-md"
              >
                <span>Become an IEEE Member</span>
                <ArrowUpRight className="w-4 h-4 text-sky-700" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}