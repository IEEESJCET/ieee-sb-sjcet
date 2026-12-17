"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { EXECOM_YEAR_LIST } from "@/config/execom";

interface DropdownItem {
  label: string;
  href: string;
}

interface NavLinkItem {
  name: string;
  href: string;
  activePrefix?: string;
  dropdown?: DropdownItem[];
}

const NAV_LINKS: NavLinkItem[] = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/#about" },
  {
    name: "Societies",
    href: "/societies/cs",
    activePrefix: "/societies",
    dropdown: [
      { label: "Computer Society (CS)", href: "/societies/cs" },
      { label: "Women in Engineering (WIE)", href: "/societies/wie" },
      { label: "Power & Energy (PES)", href: "/societies/pes" },
      { label: "Communications Society (COMSOC)", href: "/societies/comsoc" },
      { label: "Robotics & Automation (RAS)", href: "/societies/ras" },
      { label: "Industry Applications (IAS)", href: "/societies/ias" },
      { label: "SIGHT", href: "/societies/sight" },
    ],
  },
  {
    name: "Execom",
    href: "/execom/2026",
    activePrefix: "/execom",
    dropdown: EXECOM_YEAR_LIST.map((year) => ({
      label: `Execom ${year}`,
      href: `/execom/${year}`,
    })),
  },
  { name: "Gallery", href: "/gallery", activePrefix: "/gallery" },
  { name: "Achievements", href: "/achievements", activePrefix: "/achievements" },
  { name: "Events", href: "/#events" },
  { name: "Annual Report", href: "/annual-reports", activePrefix: "/annual-reports" },
  { name: "Newsletter", href: "/newsletter", activePrefix: "/newsletter" },
  { name: "SBA", href: "/#sba" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const isLinkActive = (link: NavLinkItem) => {
    if (link.href === "/") {
      return pathname === "/";
    }
    if (link.activePrefix) {
      return pathname === link.activePrefix || pathname?.startsWith(`${link.activePrefix}/`);
    }
    return false;
  };

  return (
    <header className="w-full bg-white relative z-50 transition-all border-b border-black/5 h-[70px] lg:h-[88px] shrink-0">
      <div className="w-full max-w-[1600px] h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-6">
        {/* IEEE Student Branch Logo Lockup */}
        <div className="flex items-center shrink-0">
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 lg:gap-3">
            <Image
              src="/icons/ieee-black.webp"
              alt="IEEE Logo"
              width={130}
              height={44}
              priority
              className="object-contain h-7 sm:h-8 lg:h-9 w-auto shrink-0"
              style={{ width: "auto" }}
            />
            <div className="h-7 sm:h-8 lg:h-9 w-[1.5px] bg-black/80 shrink-0" aria-hidden="true" />
            <div className="flex flex-col justify-center leading-none">
              <span className="font-sans text-[8px] sm:text-[9px] lg:text-[10px] font-medium tracking-[0.2em] text-black/85 uppercase whitespace-nowrap">
                STUDENT BRANCH
              </span>
              <span className="font-sans text-xs sm:text-sm lg:text-[17px] font-bold tracking-wide text-black uppercase mt-0.5 whitespace-nowrap">
                SJCET PALAI
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          className="hidden xl:flex items-center gap-2.5 2xl:gap-4 justify-center flex-1 px-2 xl:px-3"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link);

            if (link.dropdown) {
              const isOpen = openDropdown === link.name;
              return (
                <div
                  key={link.name}
                  className="relative group py-2"
                  onMouseEnter={() => setOpenDropdown(link.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown((prev) => (prev === link.name ? null : link.name))}
                    className={`flex items-center gap-1 font-calsans text-[15px] 2xl:text-[17px] font-normal leading-normal transition-colors py-1 px-1 whitespace-nowrap cursor-pointer ${
                      active ? "text-[#0066AF]" : "text-black hover:text-[#0066AF]"
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isOpen ? "rotate-180" : "group-hover:rotate-180"
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu Container with zero-gap hover bridge */}
                  <div
                    className={`absolute top-full left-0 pt-1 min-w-52 w-max max-w-72 transition-all duration-200 z-50 ${
                      isOpen
                        ? "opacity-100 visible translate-y-0 pointer-events-auto"
                        : "opacity-0 invisible -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="bg-white rounded-xl shadow-2xl border border-black/10 py-2.5 max-h-[70vh] overflow-y-auto">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-5 py-2.5 font-calsans text-base whitespace-nowrap hover:bg-[#0066AF]/10 hover:text-[#0066AF] transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-calsans text-[15px] 2xl:text-[17px] font-normal leading-normal transition-colors py-2 px-1 whitespace-nowrap ${
                  active ? "text-[#0066AF]" : "text-black hover:text-[#0066AF]"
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

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-black/10 px-6 py-6 transition-all duration-300">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link);
              return (
                <div key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block font-calsans text-2xl py-2 ${
                      active ? "text-[#0066AF]" : "text-black hover:text-[#0066AF]"
                    }`}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="pl-4 pt-1 pb-2 flex flex-col gap-2 border-l-2 border-[#0066AF]/20 ml-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="font-calsans text-lg text-black/80 hover:text-[#0066AF]"
                        >
                          {item.label}
                        </Link>
                      ))}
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
