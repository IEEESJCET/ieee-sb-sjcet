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
      <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-12 lg:px-20 pt-16 sm:pt-20 pb-10 flex flex-col justify-between">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-16">
          {/* Left Column: Logo + Brand + Description */}
          <div className="w-full lg:max-w-xl flex flex-col gap-6">
            {/* Logo and Brand */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white flex items-center justify-center p-2.5 shadow-lg shrink-0">
                <Image
                  src="/icons/ieee-black.png"
                  alt="IEEE Logo"
                  width={72}
                  height={36}
                  className="object-contain"
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-normal leading-tight text-white tracking-wide">
                  IEEE SB
                </span>
                <span className="text-xs sm:text-sm font-normal text-white/70 tracking-widest uppercase">
                  SJCET PALAI
                </span>
              </div>
            </div>

            {/* Description matching the reference text spirit */}
            <p className="text-white/80 text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-lg">
              Whether you&apos;re attending technical workshops, building innovative
              projects, competing in hackathons, or connecting with global industry
              leaders, the IEEE Student Branch SJCET empowers your entire technical
              journey in one place.
            </p>
          </div>

          {/* Right Column: 2 Navigation Columns */}
          <div className="w-full lg:w-auto flex flex-row flex-wrap sm:flex-nowrap gap-12 sm:gap-20 lg:gap-28">
            {/* Column 1 */}
            <div className="flex flex-col gap-3 sm:gap-4 min-w-[140px]">
              <Link
                href="/"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                Home
              </Link>
              <Link
                href="#about"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                About us
              </Link>
              <Link
                href="#societies"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                Societies
              </Link>
              <Link
                href="#execom"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                Execom
              </Link>
              <Link
                href="#events"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                Our Events
              </Link>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-3 sm:gap-4 min-w-[140px]">
              <Link
                href="https://www.ieee.org/membership/join/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                Join IEEE
              </Link>
              <Link
                href="#achievements"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                Achievements
              </Link>
              <Link
                href="#newsletter"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                Newsletter
              </Link>
              <Link
                href="#sba"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                SBA
              </Link>
              <Link
                href="https://www.ieee.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/85 hover:text-white transition-colors text-lg sm:text-xl font-normal"
              >
                IEEE Website
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full border-t border-white/15 my-8 sm:my-12" />

        {/* Bottom Credits Line matching reference */}
        <div className="w-full text-center">
          <p className="text-white/75 text-sm sm:text-base font-normal tracking-wider">
            IEEE SB 2026 SJCET - TECH TEAM
          </p>
        </div>
      </div>
    </footer>
  );
}