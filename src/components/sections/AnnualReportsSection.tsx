import React from "react";

export default function AnnualReportsSection() {
  return (
    <section className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-14 lg:py-18 flex justify-center">
      {/* Outer Container with vertical gradient */}
      <div
        className="w-full min-h-[360px] sm:min-h-[440px] lg:h-[480px] xl:h-[520px] rounded-[20px] sm:rounded-[24px] lg:rounded-[26px] flex flex-col items-center justify-between p-6 sm:p-8 lg:p-10 relative shadow-xl transition-all"
        style={{
          border: "3.005px solid #000000",
          background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
        }}
      >
        {/* Top Badge: "Annual Reports" */}
        <div
          className="w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[420px] h-[50px] sm:h-[64px] lg:h-[74px] rounded-[16px] sm:rounded-[20px] lg:rounded-[24px] flex items-center justify-center px-4 shadow-md shrink-0"
          style={{
            background: "linear-gradient(91deg, #0066AF -141.01%, #002B49 99.28%)",
          }}
        >
          <h2 className="font-calsans text-white text-lg sm:text-2xl lg:text-[28px] font-normal leading-none tracking-wide text-center select-none">
            Annual Reports
          </h2>
        </div>

        {/* Center Content: <content> */}
        <div className="w-full flex-1 flex items-center justify-center py-8 sm:py-12">
          <span className="font-calsans text-white text-3xl sm:text-5xl lg:text-[64px] xl:text-[72px] font-normal leading-none tracking-wide text-center select-none">
            &lt;content&gt;
          </span>
        </div>

        {/* Bottom spacing anchor to balance layout */}
        <div className="h-2 sm:h-4" aria-hidden="true" />
      </div>
    </section>
  );
}