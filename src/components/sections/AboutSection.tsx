import React from "react";

export default function AboutSection() {
  return (
    <section id="about" className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 pt-6 pb-12 sm:pb-16 lg:pb-20 flex flex-col items-center">
      {/* Title: About Our Student Branch */}
      <div className="w-full flex items-center justify-center mb-6 sm:mb-8 lg:mb-10 text-center">
        <h2 className="font-calsans text-black text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-normal leading-tight select-none">
          About Our Student Branch
        </h2>
      </div>

      {/* Outer Gradient Container */}
      <div
        className="w-full min-h-[340px] sm:min-h-[400px] lg:h-[450px] xl:h-[480px] rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] flex flex-col lg:flex-row items-center justify-center lg:justify-around p-6 sm:p-8 lg:p-12 gap-8 lg:gap-12 shadow-md transition-all"
        style={{
          border: "3.307px solid #000000",
          background: "linear-gradient(105deg, #0066AF 0.98%, #002B49 100%)",
        }}
      >
        {/* Left Item: White Box with <video> */}
        <div
          className="w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[440px] aspect-[780.53/557.286] rounded-[16px] sm:rounded-[20px] lg:rounded-[22px] bg-white flex items-center justify-center shadow-md shrink-0 p-4"
          style={{
            border: "2.48px solid #FFFFFF",
          }}
        >
          <span className="font-calsans text-black text-2xl sm:text-4xl lg:text-[48px] font-normal tracking-wide select-none">
            &lt;video&gt;
          </span>
        </div>

        {/* Right Item: <content> in White */}
        <div className="w-full lg:w-auto flex items-center justify-center text-center shrink-0">
          <span className="font-calsans text-white text-2xl sm:text-4xl lg:text-[48px] font-normal leading-none tracking-wide select-none">
            &lt;content&gt;
          </span>
        </div>
      </div>
    </section>
  );
}