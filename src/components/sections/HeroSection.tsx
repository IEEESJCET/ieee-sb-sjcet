import React from "react";

export default function HeroSection() {
  return (
    <section className="w-full max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col justify-center min-h-[calc(100vh-70px)] lg:min-h-[calc(100vh-88px)] lg:h-[calc(100vh-88px)] py-6 sm:py-8 lg:py-0">
      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 my-auto">
        {/* Left Column: Heading and <content> */}
        <div className="w-full lg:w-auto flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
          {/* Heading: IEEE SB SJCET */}
          <h1 className="font-calsans text-black text-3xl sm:text-5xl lg:text-[54px] xl:text-[62px] font-normal leading-[1.1] max-w-[480px]">
            IEEE SB SJCET
          </h1>

          {/* Placeholder: <content> */}
          <div className="mt-3 sm:mt-5 font-calsans text-black text-xl sm:text-2xl lg:text-[28px] font-normal leading-normal max-w-[200px]">
            &lt;content&gt;
          </div>
        </div>

        {/* Right Column: <IMAGE> Placeholder Card */}
        <div className="w-full flex-1 max-w-[620px] max-h-[min(420px,50vh)] flex items-center justify-center">
          <div
            className="w-full aspect-[1137/723] max-h-[420px] rounded-[18px] sm:rounded-[22px] lg:rounded-[24px] border-[0.96px] border-black bg-white flex items-center justify-center p-6 shadow-sm hover:shadow-md transition-shadow"
            style={{
              borderWidth: "0.96px",
              borderColor: "#000000",
            }}
          >
            <span className="font-calsans text-black text-3xl sm:text-5xl lg:text-6xl tracking-wider select-none">
              &lt;IMAGE&gt;
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}