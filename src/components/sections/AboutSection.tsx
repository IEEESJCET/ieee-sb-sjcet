import React from "react";

export default function AboutSection() {
  return (
    <section id="about" className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pt-8 pb-16 sm:pb-24 lg:pb-32 flex flex-col items-center">
      {/* Title: About Our Student Branch */}
      <div className="w-full max-w-[1103.594px] flex items-center justify-center mb-8 sm:mb-12 lg:mb-16 text-center">
        <h2 className="font-calsans text-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[84.139px] font-normal leading-tight select-none">
          About Our Student Branch
        </h2>
      </div>

      {/* Outer Gradient Container */}
      <div
        className="w-full max-w-[1770px] min-h-[380px] sm:min-h-[550px] lg:min-h-[700px] xl:h-[919px] rounded-[28px] sm:rounded-[44px] lg:rounded-[60px] flex flex-col lg:flex-row items-center justify-center lg:justify-around p-6 sm:p-10 md:p-14 lg:p-16 gap-8 lg:gap-14 shadow-lg transition-all"
        style={{
          border: "3.307px solid #000000",
          background: "linear-gradient(105deg, #0066AF 0.98%, #002B49 100%)",
        }}
      >
        {/* Left Item: White Box with <video> */}
        <div
          className="w-full max-w-[340px] sm:max-w-[500px] md:max-w-[620px] lg:max-w-[780.53px] aspect-[780.53/557.286] max-h-[557.286px] rounded-[16px] sm:rounded-[20px] lg:rounded-[23.025px] bg-white flex items-center justify-center shadow-md shrink-0 p-4"
          style={{
            border: "2.48px solid #FFFFFF",
          }}
        >
          <span className="font-calsans text-black text-3xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[106.893px] font-normal tracking-wide select-none">
            &lt;video&gt;
          </span>
        </div>

        {/* Right Item: <content> in White */}
        <div className="w-full lg:w-auto flex items-center justify-center text-center shrink-0">
          <span className="font-calsans text-white text-3xl sm:text-5xl md:text-6xl lg:text-[69.384px] font-normal leading-none tracking-wide select-none">
            &lt;content&gt;
          </span>
        </div>
      </div>
    </section>
  );
}