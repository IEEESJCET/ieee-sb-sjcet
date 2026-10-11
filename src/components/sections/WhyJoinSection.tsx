import React from "react";

export default function WhyJoinSection() {
  return (
    <section className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-20 lg:py-28 flex flex-col">
      {/* Title: Why Join IEEE? with gradient text */}
      <div className="w-full max-w-[1432px] mb-6 sm:mb-10 lg:mb-14">
        <h2
          className="font-calsans text-4xl sm:text-6xl md:text-8xl lg:text-[140px] xl:text-[200px] 2xl:text-[277.563px] font-normal leading-[1.11] select-none"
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
      <div className="w-full flex flex-col xl:flex-row items-center xl:items-stretch justify-between gap-8 lg:gap-12">
        {/* Left Column: Outer Border enclosing the 3 <photo> cards */}
        <div
          className="w-full max-w-[560px] xl:max-w-[560px] rounded-[28px] sm:rounded-[36px] lg:rounded-[44px] bg-white p-4 sm:p-6 lg:p-[32px] flex flex-col justify-between gap-4 sm:gap-6 lg:gap-[30px] shrink-0"
          style={{
            border: "2.704px solid #000000",
          }}
        >
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="w-full max-w-[497.477px] h-[130px] sm:h-[180px] lg:h-[220px] xl:h-[250.541px] rounded-[16px] sm:rounded-[20px] lg:rounded-[25.096px] bg-white flex items-center justify-center p-4 transition-transform hover:scale-[1.02]"
              style={{
                border: "2.704px solid #000000",
              }}
            >
              <span className="font-calsans text-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[83.057px] font-normal tracking-wide select-none">
                &lt;photo&gt;
              </span>
            </div>
          ))}
        </div>

        {/* Right Column: Outer White Card enclosing the Big Gradient Box */}
        <div
          className="w-full max-w-[1197.731px] min-h-[380px] sm:min-h-[550px] lg:min-h-[800px] xl:h-[1188.718px] rounded-[32px] sm:rounded-[46px] lg:rounded-[63.086px] bg-white flex items-center justify-center p-4 sm:p-6 lg:p-[40.85px] shrink-0"
          style={{
            border: "2.704px solid #000000",
          }}
        >
          {/* Inner Big Gradient Box */}
          <div
            className="w-full max-w-[1116px] h-full min-h-[340px] sm:min-h-[500px] lg:min-h-[720px] xl:h-[1114px] rounded-[24px] sm:rounded-[48px] lg:rounded-[70px] xl:rounded-[94px] flex items-center justify-center p-6 sm:p-12 lg:p-16 shadow-inner"
            style={{
              background: "linear-gradient(163deg, #000000 3.53%, #0066AF 84.28%)",
            }}
          >
            <span className="font-calsans text-white text-3xl sm:text-6xl md:text-8xl lg:text-[110px] xl:text-[140.736px] font-normal tracking-wide text-center select-none">
              &lt;content&gt;
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}