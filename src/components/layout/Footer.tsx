import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="w-full text-white font-calsans border-t border-black/20 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #001f3f 50%, #0066AF 100%)",
      }}
    >
      <div className="w-full max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-10 pt-12 sm:pt-14 pb-8 flex flex-col justify-between">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-14">
          {/* Left Column: Logo + Brand + Description */}
          <div className="w-full lg:max-w-md flex flex-col gap-4 sm:gap-5">
            {/* Logo and Brand */}
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center p-2 shadow-md shrink-0">
                <Image
                  src="/icons/ieee-black.png"
                  alt="IEEE Logo"
                  width={60}
                  height={30}
                  className="object-contain"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-normal leading-tight text-white tracking-wide">
                  IEEE SB
                </span>
                <span className="text-xs font-normal text-white/70 tracking-widest uppercase">
                  SJCET PALAI
                </span>
              </div>
            </div>

            {/* Description matching the reference text spirit */}
            <p className="text-white/80 text-sm sm:text-base font-normal leading-relaxed">
              Whether you&apos;re attending technical workshops, building innovative
              projects, competing in hackathons, or connecting with global industry
              leaders, the IEEE Student Branch SJCET empowers your entire technical
              journey in one place.
            </p>
          </div>

          {/* Right Column: 2 Navigation Columns */}
          <div className="w-full lg:w-auto flex flex-row flex-wrap sm:flex-nowrap gap-10 sm:gap-16 lg:gap-20">
            {/* Column 1 */}
            <div className="flex flex-col gap-2.5 sm:gap-3.5 min-w-[120px]">
              <Link
                href="/"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                Home
              </Link>
              <Link
                href="/#about"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                About us
              </Link>
              <Link
                href="/societies/cs"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                Societies
              </Link>
              <Link
                href="/#execom"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                Execom
              </Link>
              <Link
                href="/#events"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                Our Events
              </Link>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-2.5 sm:gap-3.5 min-w-[120px]">
              <Link
                href="https://www.ieee.org/membership/join/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                Join IEEE
              </Link>
              <Link
                href="/achievements"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                Achievements
              </Link>
              <Link
                href="/#newsletter"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                Newsletter
              </Link>
              <Link
                href="/#sba"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                SBA
              </Link>
              <Link
                href="https://www.ieee.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
              >
                IEEE Website
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-white/15 my-6 sm:my-8" />

        {/* Bottom Credits Line matching reference */}
        <div className="w-full text-center">
          <p className="text-white/70 text-xs sm:text-sm font-normal tracking-wider">
            IEEE SB 2026 SJCET - TECH TEAM
          </p>
        </div>
      </div>
    </footer>
  );
}