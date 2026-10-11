import React from "react";

export default function AnnualReportsSection() {
  return (
    <section className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-20 lg:py-28 flex justify-center">
      {/* Outer Container with vertical gradient */}
      <div
        className="w-full max-w-[1666.627px] min-h-[440px] sm:min-h-[650px] lg:min-h-[900px] xl:h-[1269px] rounded-[20px] sm:rounded-[24px] lg:rounded-[27.891px] flex flex-col items-center justify-between p-6 sm:p-10 md:p-14 lg:p-16 relative shadow-2xl transition-all"
        style={{
          border: "3.005px solid #000000",
          background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
        }}
      >
        {/* Top Badge: "Annual Reports" */}
        <div
          className="w-full max-w-[320px] sm:max-w-[480px] md:max-w-[620px] lg:max-w-[773.219px] h-[64px] sm:h-[100px] md:h-[125px] lg:h-[157.248px] rounded-[18px] sm:rounded-[26px] lg:rounded-[35.055px] flex items-center justify-center px-4 shadow-lg shrink-0"
          style={{
            background: "linear-gradient(91deg, #0066AF -141.01%, #002B49 99.28%)",
          }}
        >
          <h2 className="font-calsans text-white text-xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[91.023px] font-normal leading-none tracking-wide text-center select-none">
            Annual Reports
          </h2>
        </div>

        {/* Center Content: <content> */}
        <div className="w-full flex-1 flex items-center justify-center py-12 sm:py-20">
          <span className="font-calsans text-white text-4xl sm:text-7xl md:text-8xl lg:text-[120px] xl:text-[156.406px] font-normal leading-none tracking-wide text-center select-none">
            &lt;content&gt;
          </span>
        </div>

        {/* Bottom spacing anchor to balance layout */}
        <div className="h-4 sm:h-8" aria-hidden="true" />
      </div>
    </section>
  );
}