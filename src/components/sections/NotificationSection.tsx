import React from "react";

export default function NotificationSection() {
  return (
    <section className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-8 sm:py-12 lg:py-20 flex justify-center">
      {/* Outer Notification Box */}
      <div
        className="w-full max-w-[1639.819px] rounded-[28px] sm:rounded-[42px] lg:rounded-[58.98px] bg-white flex flex-col items-center overflow-hidden transition-all duration-300"
        style={{
          border: "3.323px solid #000000",
        }}
      >
        {/* Top Header Area: "Notifications" */}
        <div
          className="w-full flex items-center justify-center py-4 sm:py-6 lg:py-7 border-b"
          style={{
            borderBottom: "3.323px solid #000000",
          }}
        >
          <h2 className="font-calsans text-black text-2xl sm:text-4xl lg:text-[57.95px] font-normal leading-normal text-center select-none">
            Notifications
          </h2>
        </div>

        {/* Content Area with Inner Gradient Box */}
        <div className="w-full p-4 sm:p-6 md:p-8 lg:p-[32px] flex items-center justify-center">
          <div
            className="w-full max-w-[1573px] min-h-[380px] sm:min-h-[550px] lg:min-h-[750px] xl:h-[1090px] rounded-[20px] sm:rounded-[24px] lg:rounded-[27.847px] flex flex-col lg:flex-row items-center justify-center lg:justify-around p-6 sm:p-10 lg:p-16 gap-8 lg:gap-12"
            style={{
              border: "0.96px solid #000000",
              background: "linear-gradient(180deg, #000000 0%, #0066AF 100%)",
            }}
          >
            {/* Left Item: White Box with <Photo> */}
            <div
              className="w-full max-w-[320px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[621px] aspect-square max-h-[628.497px] rounded-[20px] sm:rounded-[26px] lg:rounded-[31.358px] bg-white flex items-center justify-center shadow-lg shrink-0 p-4"
              style={{
                border: "3.378px solid #000000",
              }}
            >
              <span className="font-calsans text-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] font-normal tracking-wide select-none">
                &lt;Photo&gt;
              </span>
            </div>

            {/* Right Item: <Content> in White */}
            <div className="w-full lg:w-auto flex items-center justify-center text-center shrink-0">
              <span className="font-calsans text-white text-4xl sm:text-6xl md:text-8xl lg:text-[100px] xl:text-[129.583px] font-normal leading-none tracking-wide select-none">
                &lt;Content&gt;
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}