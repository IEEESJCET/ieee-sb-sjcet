"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/", active: true },
  { name: "About us", href: "#about" },
  { name: "Societies", href: "#societies", hasDropdown: true },
  { name: "Execom", href: "#execom" },
  { name: "Achievements", href: "#achievements" },
  { name: "Events", href: "#events" },
  { name: "Newsletter", href: "#newsletter" },
  { name: "SBA", href: "#sba" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [societiesDropdownOpen, setSocietiesDropdownOpen] = useState(false);

  return (
    <header className="w-full bg-white relative z-50 transition-all border-b border-black/5">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between min-h-[90px] lg:h-[129px]">
        {/* IEEE Logo Container with user metrics: width: 270.391px; height: 129px */}
        <div className="flex w-[160px] sm:w-[220px] lg:w-[270.391px] h-[70px] sm:h-[90px] lg:h-[129px] items-center justify-center shrink-0">
          <Link href="/" className="relative w-full h-full flex items-center justify-center">
            <Image
              src="/icons/ieee-black.png"
              alt="IEEE Logo"
              width={270}
              height={129}
              priority
              className="object-contain w-auto h-[48px] sm:h-[64px] lg:h-[84px] max-w-full"
              style={{ width: "auto", height: "auto" }}
            />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden xl:flex items-center gap-4 2xl:gap-7 justify-center flex-1 px-4"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.name}
                  className="relative group"
                  onMouseEnter={() => setSocietiesDropdownOpen(true)}
                  onMouseLeave={() => setSocietiesDropdownOpen(false)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 font-calsans text-black text-lg xl:text-xl 2xl:text-[26px] min-[1800px]:text-[32px] font-normal leading-normal hover:text-[#0066AF] transition-colors py-2 px-1 cursor-pointer"
                    aria-expanded={societiesDropdownOpen}
                  >
                    <span>{link.name}</span>
                    <ChevronDown className="w-4 h-4 2xl:w-5 2xl:h-5 transition-transform group-hover:rotate-180" />
                  </button>

                  {/* Dropdown Menu */}
                  <div
                    className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-black/10 py-3 transition-all duration-200 z-50 ${societiesDropdownOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-2 pointer-events-none"
                      }`}
                  >
                    <Link
                      href="#computer-society"
                      className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                    >
                      Computer Society (CS)
                    </Link>
                    <Link
                      href="#ias"
                      className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                    >
                      Industry Applications (IAS)
                    </Link>
                    <Link
                      href="#pes"
                      className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                    >
                      Power & Energy (PES)
                    </Link>
                    <Link
                      href="#ras"
                      className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                    >
                      Robotics & Automation (RAS)
                    </Link>
                    <Link
                      href="#wie"
                      className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                    >
                      Women in Engineering (WIE)
                    </Link>
                    <Link
                      href="#sight"
                      className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                    >
                      SIGHT
                    </Link>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-calsans text-lg xl:text-xl 2xl:text-[26px] min-[1800px]:text-[32px] font-normal leading-normal transition-colors py-2 px-1 whitespace-nowrap ${link.active
                  ? "text-[#0066AF]"
                  : "text-black hover:text-[#0066AF]"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Join IEEE Button (Right side) */}
        <div className="hidden xl:flex items-center shrink-0">
          <Link
            href="https://www.ieee.org/membership/join/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border-[2px] border-black rounded-full px-7 py-2.5 font-calsans text-lg 2xl:text-2xl text-black hover:bg-black hover:text-white transition-all duration-200 active:scale-95"
          >
            Join IEEE
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex xl:hidden items-center gap-3">
          <Link
            href="https://www.ieee.org/membership/join/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="sm:inline-flex hidden border-[1.5px] border-black rounded-full px-4 py-1.5 font-calsans text-sm text-black hover:bg-black hover:text-white transition-colors"
          >
            Join IEEE
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-black hover:text-[#0066AF] rounded-lg transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-black/10 px-6 py-6 transition-all duration-300">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block font-calsans text-2xl py-2 ${link.active ? "text-[#0066AF]" : "text-black hover:text-[#0066AF]"
                    }`}
                >
                  {link.name}
                </Link>
                {link.hasDropdown && (
                  <div className="pl-4 pt-1 pb-2 flex flex-col gap-2 border-l-2 border-[#0066AF]/20 ml-2">
                    <Link
                      href="#computer-society"
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                    >
                      Computer Society
                    </Link>
                    <Link
                      href="#ias"
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                    >
                      Industry Applications (IAS)
                    </Link>
                    <Link
                      href="#pes"
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                    >
                      Power & Energy (PES)
                    </Link>
                    <Link
                      href="#ras"
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                    >
                      Robotics & Automation (RAS)
                    </Link>
                    <Link
                      href="#wie"
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                    >
                      Women in Engineering (WIE)
                    </Link>
                    <Link
                      href="#sight"
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                    >
                      SIGHT
                    </Link>
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-black/10">
              <Link
                href="https://www.ieee.org/membership/join/index.html"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center border-[2px] border-black rounded-full py-3 font-calsans text-xl text-black hover:bg-black hover:text-white transition-all text-center"
              >
                Join IEEE
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}