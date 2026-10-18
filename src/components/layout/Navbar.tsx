"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/#about" },
  { name: "Societies", href: "/societies/cs", hasDropdown: true },
  { name: "Execom", href: "/#execom" },
  { name: "Achievements", href: "/achievements" },
  { name: "Events", href: "/#events" },
  { name: "Newsletter", href: "/newsletter" },
  { name: "SBA", href: "/#sba" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [societiesDropdownOpen, setSocietiesDropdownOpen] = useState(false);
  const pathname = usePathname();

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href === "/achievements") {
      return pathname === "/achievements" || pathname?.startsWith("/achievements/");
    }
    if (href === "/newsletter") {
      return pathname === "/newsletter" || pathname?.startsWith("/newsletter/");
    }
    return false;
  };

  const isSocietiesActive = pathname?.startsWith("/societies");

  return (
    <header className="w-full bg-white relative z-50 transition-all border-b border-black/5 h-[70px] lg:h-[88px] shrink-0">
      <div className="w-full max-w-[1360px] h-full mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* IEEE Logo Container: scaled cleanly for desktop */}
        <div className="flex w-[150px] sm:w-[180px] lg:w-[200px] h-[60px] lg:h-[72px] items-center justify-center shrink-0">
          <Link href="/" className="relative w-full h-full flex items-center justify-center">
            <Image
              src="/icons/ieee-black.webp"
              alt="IEEE Logo"
              width={200}
              height={72}
              priority
              className="object-contain w-auto h-[44px] sm:h-[50px] lg:h-[56px] max-w-full"
              style={{ width: "auto", height: "auto" }}
            />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden xl:flex items-center gap-4 2xl:gap-6 justify-center flex-1 px-4"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.name}
                  className="relative group py-2"
                  onMouseEnter={() => setSocietiesDropdownOpen(true)}
                  onMouseLeave={() => setSocietiesDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setSocietiesDropdownOpen((prev) => !prev)}
                    className={`flex items-center gap-1 font-calsans text-base lg:text-lg xl:text-xl font-normal leading-normal transition-colors py-1 px-1 cursor-pointer ${isSocietiesActive ? "text-[#0066AF]" : "text-black hover:text-[#0066AF]"
                      }`}
                    aria-expanded={societiesDropdownOpen}
                  >
                    <span>{link.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${societiesDropdownOpen ? "rotate-180" : "group-hover:rotate-180"}`} />
                  </button>

                  {/* Dropdown Menu Container with zero-gap hover bridge */}
                  <div
                    className={`absolute top-full left-0 pt-1 w-72 transition-all duration-200 z-50 ${societiesDropdownOpen
                      ? "opacity-100 visible translate-y-0 pointer-events-auto"
                      : "opacity-0 invisible -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto"
                      }`}
                  >
                    <div className="bg-white rounded-xl shadow-2xl border border-black/10 py-2.5 overflow-hidden">
                      <Link
                        href="/societies/cs"
                        onClick={() => setSocietiesDropdownOpen(false)}
                        className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                      >
                        Computer Society (CS)
                      </Link>
                      <Link
                        href="/societies/wie"
                        onClick={() => setSocietiesDropdownOpen(false)}
                        className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                      >
                        Women in Engineering (WIE)
                      </Link>
                      <Link
                        href="/societies/pes"
                        onClick={() => setSocietiesDropdownOpen(false)}
                        className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                      >
                        Power & Energy (PES)
                      </Link>
                      <Link
                        href="/societies/comsoc"
                        onClick={() => setSocietiesDropdownOpen(false)}
                        className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                      >
                        Communications Society (COMSOC)
                      </Link>
                      <Link
                        href="/societies/ras"
                        onClick={() => setSocietiesDropdownOpen(false)}
                        className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                      >
                        Robotics & Automation (RAS)
                      </Link>
                      <Link
                        href="/societies/ias"
                        onClick={() => setSocietiesDropdownOpen(false)}
                        className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                      >
                        Industry Applications (IAS)
                      </Link>
                      <Link
                        href="/societies/sight"
                        onClick={() => setSocietiesDropdownOpen(false)}
                        className="block px-5 py-2.5 font-calsans text-base hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                      >
                        SIGHT
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-calsans text-base lg:text-lg xl:text-xl font-normal leading-normal transition-colors py-2 px-1 whitespace-nowrap ${isLinkActive(link.href)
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
            className="inline-flex items-center justify-center border-[1.5px] border-black rounded-full px-5 py-2 font-calsans text-base lg:text-lg text-black hover:bg-black hover:text-white transition-all duration-200 active:scale-95"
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

      {/* Mobile Drawer Navigation (preserved) */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-black/10 px-6 py-6 transition-all duration-300">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const active = link.hasDropdown ? isSocietiesActive : isLinkActive(link.href);
              return (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block font-calsans text-2xl py-2 ${active ? "text-[#0066AF]" : "text-black hover:text-[#0066AF]"
                      }`}
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-4 pt-1 pb-2 flex flex-col gap-2 border-l-2 border-[#0066AF]/20 ml-2">
                      <Link
                        href="/societies/cs"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                      >
                        Computer Society (CS)
                      </Link>
                      <Link
                        href="/societies/wie"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                      >
                        Women in Engineering (WIE)
                      </Link>
                      <Link
                        href="/societies/pes"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                      >
                        Power & Energy (PES)
                      </Link>
                      <Link
                        href="/societies/comsoc"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                      >
                        Communications Society (COMSOC)
                      </Link>
                      <Link
                        href="/societies/ras"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                      >
                        Robotics & Automation (RAS)
                      </Link>
                      <Link
                        href="/societies/ias"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                      >
                        Industry Applications (IAS)
                      </Link>
                      <Link
                        href="/societies/sight"
                        onClick={() => setMobileMenuOpen(false)}
                        className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                      >
                        SIGHT
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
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