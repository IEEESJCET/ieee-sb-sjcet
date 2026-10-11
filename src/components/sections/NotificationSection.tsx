import React from "react";

export default function NotificationSection() {
  return (
    <section className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-16 flex justify-center">
      {/* Outer Notification Box */}
      <div
        className="w-full rounded-[28px] sm:rounded-[36px] lg:rounded-[42px] bg-white flex flex-col items-center overflow-hidden transition-all duration-300 shadow-sm"
        style={{
          border: "3.323px solid #000000",
        }}
      >
        {/* Top Header Area: "Notifications" */}
        <div
          className="w-full flex items-center justify-center py-4 sm:py-5 lg:py-6 border-b"
          style={{
            borderBottom: "3.323px solid #000000",
          }}
        >
          <h2 className="font-calsans text-black text-2xl sm:text-3xl lg:text-[40px] font-normal leading-normal text-center select-none">
            Notifications
          </h2>
        </div>

        {/* Content Area with Inner Gradient Box */}
        <div className="w-full p-4 sm:p-6 lg:p-7 flex items-center justify-center">
          <div
            className="w-full min-h-[340px] sm:min-h-[420px] lg:h-[460px] xl:h-[500px] rounded-[18px] sm:rounded-[22px] lg:rounded-[26px] flex flex-col lg:flex-row items-center justify-center lg:justify-around p-6 sm:p-8 lg:p-12 gap-8 lg:gap-12"
            style={{
              border: "0.96px solid #000000",
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Left Item: White Box with <Photo> */}
            <div
              className="w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[340px] aspect-square rounded-[18px] sm:rounded-[22px] lg:rounded-[26px] bg-white flex items-center justify-center shadow-md shrink-0 p-4"
              style={{
                border: "3.378px solid #000000",
              }}
            >
              <span className="font-calsans text-black text-2xl sm:text-4xl lg:text-[44px] font-normal tracking-wide select-none">
                &lt;Photo&gt;
              </span>
            </div>

            {/* Right Item: <Content> in White */}
            <div className="w-full lg:w-auto flex items-center justify-center text-center shrink-0">
              <span className="font-calsans text-white text-3xl sm:text-5xl lg:text-[64px] xl:text-[72px] font-normal leading-none tracking-wide select-none">
                &lt;Content&gt;
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}