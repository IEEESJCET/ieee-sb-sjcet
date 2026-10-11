import React from "react";

export default function WhyJoinSection() {
  return (
    <section className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14 lg:py-18 flex flex-col">
      {/* Title: Why Join IEEE? with gradient text */}
      <div className="w-full mb-6 sm:mb-8 lg:mb-10">
        <h2
          className="font-calsans text-4xl sm:text-5xl lg:text-[64px] xl:text-[76px] font-normal leading-[1.11] select-none"
          style={{
            background: "linear-gradient(180deg, #0066AF 0%, #002B49 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Why Join
          <br />
          IEEE?
        </h2>
      </div>

      {/* Main Content Area: Left 3 <photo> cards + Right Big <content> Card */}
      <div className="w-full flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-6 lg:gap-8">
        {/* Left Column: Outer Border enclosing the 3 <photo> cards */}
        <div
          className="w-full max-w-[380px] rounded-[22px] sm:rounded-[28px] lg:rounded-[32px] bg-white p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-3 sm:gap-4 lg:gap-5 shrink-0"
          style={{
            border: "2.704px solid #000000",
          }}
        >
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="w-full h-[85px] sm:h-[105px] lg:h-[115px] rounded-[14px] sm:rounded-[18px] bg-white flex items-center justify-center p-3 transition-transform hover:scale-[1.02]"
              style={{
                border: "2.704px solid #000000",
              }}
            >
              <span className="font-calsans text-black text-xl sm:text-2xl lg:text-[28px] font-normal tracking-wide select-none">
                &lt;photo&gt;
              </span>
            </div>
          ))}
        </div>

        {/* Right Column: Outer White Card enclosing the Big Gradient Box */}
        <div
          className="w-full flex-1 max-w-[740px] min-h-[300px] sm:min-h-[380px] lg:h-[450px] rounded-[24px] sm:rounded-[32px] lg:rounded-[38px] bg-white flex items-center justify-center p-3 sm:p-4 lg:p-5 shrink-0"
          style={{
            border: "2.704px solid #000000",
          }}
        >
          {/* Inner Big Gradient Box */}
          <div
            className="w-full h-full min-h-[280px] sm:min-h-[340px] rounded-[18px] sm:rounded-[26px] lg:rounded-[30px] flex items-center justify-center p-6 sm:p-8 lg:p-12 shadow-inner"
            style={{
              background: "linear-gradient(163deg, #000000 3.53%, #0066AF 84.28%)",
            }}
          >
            <span className="font-calsans text-white text-3xl sm:text-5xl lg:text-[60px] xl:text-[68px] font-normal tracking-wide text-center select-none">
              &lt;content&gt;
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}