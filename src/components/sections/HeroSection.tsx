import React from "react";

export default function HeroSection() {
  return (
    <section className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pt-8 sm:pt-12 lg:pt-16 pb-12 lg:pb-20">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 xl:gap-16">
        {/* Left Column: Heading and <content> */}
        <div className="w-full lg:w-auto flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
          {/* Heading: IEEE SB SJCET */}
          <h1 className="font-calsans text-black text-4xl sm:text-6xl md:text-7xl xl:text-[87.238px] font-normal leading-tight lg:leading-[1.1] max-w-[574px]">
            IEEE SB SJCET
          </h1>

          {/* Placeholder: <content> */}
          <div className="mt-4 sm:mt-6 lg:mt-8 font-calsans text-black text-2xl sm:text-3xl lg:text-[39.04px] font-normal leading-normal max-w-[256.872px]">
            &lt;content&gt;
          </div>
        </div>

        {/* Right Column: <IMAGE> Placeholder Card */}
        <div className="w-full flex-1 max-w-[1137px] flex items-center justify-center">
          <div
            className="w-full aspect-[1137/723] max-w-[1137px] max-h-[723px] min-h-[260px] sm:min-h-[400px] lg:min-h-[500px] xl:h-[723px] rounded-[18px] sm:rounded-[22px] lg:rounded-[27.847px] border-[0.96px] border-black bg-white flex items-center justify-center p-6 shadow-sm hover:shadow-md transition-shadow"
            style={{
              borderWidth: "0.96px",
              borderColor: "#000000",
            }}
          >
            <span className="font-calsans text-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-wider select-none">
              &lt;IMAGE&gt;
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}