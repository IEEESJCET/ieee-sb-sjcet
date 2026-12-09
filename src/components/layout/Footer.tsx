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
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-12">
          {/* Left Column: Logo + Brand + Description */}
          <div className="w-full lg:max-w-sm xl:max-w-md flex flex-col gap-4 sm:gap-5">
            {/* Logo and Brand */}
            <div className="flex items-center gap-3 sm:gap-4">
              <Image
                src="/icons/ieee-black.webp"
                alt="IEEE Logo"
                width={150}
                height={50}
                className="object-contain h-9 sm:h-11 w-auto invert mix-blend-screen shrink-0"
                style={{ width: "auto" }}
              />
              <div className="h-9 sm:h-11 w-[1.5px] bg-white/80 shrink-0" aria-hidden="true" />
              <div className="flex flex-col justify-center leading-none">
                <span className="font-sans text-[10px] sm:text-xs font-medium tracking-[0.24em] text-white/95 uppercase">
                  STUDENT BRANCH
                </span>
                <span className="font-sans text-lg sm:text-[22px] font-semibold tracking-wide text-white uppercase mt-1">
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

            {/* Follow Us Social Links */}
            <div className="flex flex-col gap-2.5 pt-1">
              <span className="text-sm sm:text-base font-normal text-white/90 tracking-wide">
                Follow us
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://www.instagram.com/ieeesbsjcet?knvt=eWZjcG54NGhtMHRv"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IEEE SB SJCET on Instagram"
                  className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center shadow-sm hover:scale-105 hover:bg-sky-100 transition-all"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                <a
                  href="https://youtube.com/@ieeesbsjcet?si=tg6k0aXUf8kfRLrD"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IEEE SB SJCET on YouTube"
                  className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center shadow-sm hover:scale-105 hover:bg-sky-100 transition-all"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/in/ieee-sb-sjcet-palai-2a0a3a1a6"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="IEEE SB SJCET on LinkedIn"
                  className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center shadow-sm hover:scale-105 hover:bg-sky-100 transition-all"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Middle Column: Quick Links */}
          <div className="w-full lg:w-auto flex flex-col">
            <h3 className="text-base sm:text-lg font-normal text-white tracking-wide mb-3 sm:mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              <li>
                <a
                  href="https://www.ieee.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 shrink-0" aria-hidden="true" />
                  <span>IEEE.org</span>
                </a>
              </li>
              <li>
                <a
                  href="https://ieeexplore.ieee.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 shrink-0" aria-hidden="true" />
                  <span>IEEE Xplore Digital Library</span>
                </a>
              </li>
              <li>
                <a
                  href="https://ieee-collabratec.ieee.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 shrink-0" aria-hidden="true" />
                  <span>IEEE Collabratec</span>
                </a>
              </li>
              <li>
                <a
                  href="https://spectrum.ieee.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/85 hover:text-white transition-colors text-sm sm:text-base font-normal"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 shrink-0" aria-hidden="true" />
                  <span>IEEE Spectrum Online</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: 2 Navigation Columns */}
          <div className="w-full lg:w-auto flex flex-row flex-wrap sm:flex-nowrap gap-10 sm:gap-14 lg:gap-16">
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
                href="/newsletter"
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