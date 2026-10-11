export interface SocietyConfig {
  slug: string;
  name: string;
  shortName: string;
  chapterName: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
}

export const SOCIETIES: Record<string, SocietyConfig> = {
  cs: {
    slug: "cs",
    name: "IEEE Computer Society",
    shortName: "CS",
    chapterName: "CS Chapter",
    logo: "/logos/IEEE-CS_LogoTM_black.png",
    logoWidth: 340,
    logoHeight: 120,
  },
  wie: {
    slug: "wie",
    name: "IEEE Women in Engineering",
    shortName: "WIE",
    chapterName: "WIE Chapter",
    logo: "/logos/WIE.png",
    logoWidth: 280,
    logoHeight: 120,
  },
  pes: {
    slug: "pes",
    name: "IEEE Power & Energy Society",
    shortName: "PES",
    chapterName: "PES Chapter",
    logo: "/logos/IEEE-PES.png",
    logoWidth: 290,
    logoHeight: 120,
  },
  comsoc: {
    slug: "comsoc",
    name: "IEEE Communications Society",
    shortName: "COMSOC",
    chapterName: "COMSOC Chapter",
    logo: "/logos/comsoc-black.svg",
    logoWidth: 320,
    logoHeight: 120,
  },
  ras: {
    slug: "ras",
    name: "IEEE Robotics & Automation Society",
    shortName: "RAS",
    chapterName: "RAS Chapter",
    logo: "/logos/RAS.png",
    logoWidth: 320,
    logoHeight: 120,
  },
  ias: {
    slug: "ias",
    name: "IEEE Industry Applications Society",
    shortName: "IAS",
    chapterName: "IAS Chapter",
    logo: "/logos/IAS.png",
    logoWidth: 290,
    logoHeight: 120,
  },
  sight: {
    slug: "sight",
    name: "IEEE SIGHT",
    shortName: "SIGHT",
    chapterName: "SIGHT Chapter",
    logo: "/logos/ieee-sight-logo.png",
    logoWidth: 310,
    logoHeight: 120,
  },
};