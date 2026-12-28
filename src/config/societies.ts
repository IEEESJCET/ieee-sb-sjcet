export const SOCIETY_SLUGS = [
  "cs",
  "wie",
  "pes",
  "comsoc",
  "ras",
  "ias",
  "sight",
] as const;

export type SocietySlug = (typeof SOCIETY_SLUGS)[number];

export interface SocietyExecomMember {
  name: string;
  position: string;
  image?: string;
  profileUrl: string;
  imagePosition?: string;
  imageScale?: number;
  imageOrigin?: string;
}

export interface SocietyConfig {
  slug: SocietySlug;
  name: string;
  shortName: string;
  chapterName: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  logoScale?: number;
  tagline?: string;
  about?: string;
  learnMoreUrl?: string;
  execom?: SocietyExecomMember[];
}

export const SOCIETIES: Record<SocietySlug, SocietyConfig> = {
  cs: {
    slug: "cs",
    name: "IEEE Computer Society",
    shortName: "CS",
    chapterName: "CS Chapter",
    logo: "/logos/IEEE-CS_LogoTM_black.webp",
    logoWidth: 340,
    logoHeight: 120,
    about:
      "IEEE CS SBC SJCET is a student-driven technical community that brings together students passionate about computer science and emerging technologies. Through technical sessions, workshops, coding activities, competitions, and collaborative initiatives, the chapter encourages students to strengthen their skills, explore new technologies, and connect academic learning with real-world applications. It aims to foster innovation, professional growth, and a strong culture of continuous learning among aspiring technology professionals.",
    learnMoreUrl: "https://www.computer.org/",
    execom: [
      {
        name: "Prof. Chintu Maria Thomas",
        position: "Computer Society Chapter Advisor | Faculty",
        image: "/images/chintu-maria-thomas.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/chintu-maria-thomas",
        imagePosition: "50% 15%",
      },
      {
        name: "Amrutha KA",
        position: "Chair Computer Society",
        image: "/images/amrutha-k-a.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/amrutha-k-a",
        imagePosition: "50% 62%",
      },
      {
        name: "Joe George",
        position: "Vice Chair Computer Society",
        image: "/images/joe-george.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/joe-george",
        imagePosition: "50% 20%",
      },
      {
        name: "Mia Samson",
        position: "Secretary Computer Society",
        image: "/images/mia-samson.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/mia-samson",
        imagePosition: "50% 20%",
      },
      {
        name: "Chinmaya Dev",
        position: "Women in Computing Representative",
        image: "/images/chinmaya-dev.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/chinmaya-dev",
        imagePosition: "50% 20%",
      },
    ],
  },
  wie: {
    slug: "wie",
    name: "IEEE Women in Engineering",
    shortName: "WIE",
    chapterName: "WIE Chapter",
    logo: "/logos/WIE.webp",
    logoWidth: 280,
    logoHeight: 120,
    about:
      "IEEE WIE SBC SJCET is a vibrant community committed to empowering women in engineering, technology, and innovation. Through technical programmes, leadership initiatives, and networking opportunities, we encourage students to learn, connect, and grow. The chapter provides a platform for women to explore their potential, share ideas, and become confident future leaders.",
    learnMoreUrl: "https://wie.ieee.org/",
    execom: [
      {
        name: "Prof. Akhila Lakshmi R",
        position: "WIE Chapter Advisor | Faculty",
        image: "/images/akhila-lakshmi-r.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/akhila-lakshmi-r",
        imagePosition: "50% 15%",
      },
      {
        name: "Annmaria Thankachan",
        position: "WIE Chair",
        image: "/images/annmaria-thankachan.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/annmaria-thankachan",
        imagePosition: "50% 18%",
      },
      {
        name: "Joshna Jojo",
        position: "WIE Vice Chair",
        image: "/images/joshna-jojo.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/joshna-jojo",
        imagePosition: "50% 100%",
        imageScale: 1.9,
        imageOrigin: "42.5% 75%",
      },
      {
        name: "Aiswarya S",
        position: "Secretary of WIE",
        image: "/images/aiswarya--s.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/aiswarya-varakappallil",
        imagePosition: "50% 25%",
      },
    ],
  },
  pes: {
    slug: "pes",
    name: "IEEE Power & Energy Society",
    shortName: "PES",
    chapterName: "PES Chapter",
    logo: "/logos/IEEE-PES.webp",
    logoWidth: 290,
    logoHeight: 120,
    about:
      "IEEE PES SBC SJCET is a student-driven technical community focused on exploring the evolving field of power and energy. Through technical sessions, workshops, competitions, and hands-on activities, the chapter provides students with opportunities to learn about power systems, renewable energy, smart grids, and emerging technologies. It encourages members to connect theoretical knowledge with practical applications while developing the skills needed to contribute to a sustainable energy future.",
    learnMoreUrl: "https://ieee-pes.org/",
    execom: [
      {
        name: "Prof. Shanooga Chandran",
        position: "PES Chapter Advisor | Faculty",
        image: "/images/shanooga-chandran.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/shanooga-chandran",
        imagePosition: "50% 18%",
      },
      {
        name: "Kevin Geo Saji",
        position: "Chairperson of PES",
        image: "/images/kevin-geo-saji.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/kevin-geo-saji",
        imagePosition: "50% 20%",
      },
      {
        name: "Devika S Nair",
        position: "Vice Chair of PES",
        image: "/images/devika-s-nair.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/devika-s-nair",
        imagePosition: "50% 35%",
      },
      {
        name: "Neha Rajan",
        position: "Secretary of PES",
        image: "/images/neha-rajan.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/neha-rajan",
        imagePosition: "50% 25%",
      },
    ],
  },
  comsoc: {
    slug: "comsoc",
    name: "IEEE Communications Society",
    shortName: "COMSOC",
    chapterName: "COMSOC Chapter",
    logo: "/logos/comsoc-black.svg",
    logoWidth: 320,
    logoHeight: 120,
    logoScale: 0.65,
    about:
      "IEEE ComSoc is the leading global organization dedicated to advancing communication technologies. With over 30,000 members worldwide, it serves as a trusted source for information, networking, and professional development for researchers, engineers, educators, and industry professionals. Our mission is to promote the advancement of communication systems and technologies and support the professional growth of our members. Through conferences, publications, and educational programs, we provide a platform for innovation, collaboration, and leadership in the field of communications.",
    execom: [
      {
        name: "Prof. Sanju Sebastian",
        position: "Comsoc Chapter Advisor",
        image: "/images/sanju-sebastian.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sanju-sebastian",
        imagePosition: "50% 40%",
      },
      {
        name: "Aiswarya S",
        position: "Chairperson of Comsoc",
        image: "/images/aiswarya-s.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/aiswarya-s",
        imagePosition: "50% 68%",
      },
      {
        name: "Lena Annette Wilson",
        position: "Vice Chair of Comsoc",
        image: "/images/lena-annette-wilson.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/lena-annette-wilson",
        imagePosition: "50% 35%",
      },
      {
        name: "Sandra Biju",
        position: "Secretary of Comsoc",
        image: "/images/sandra-biju.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sandra-biju",
        imagePosition: "50% 30%",
      },
    ],
  },
  ras: {
    slug: "ras",
    name: "IEEE Robotics & Automation Society",
    shortName: "RAS",
    chapterName: "RAS Chapter",
    logo: "/logos/RAS.webp",
    logoWidth: 320,
    logoHeight: 120,
    tagline: "The RAS Way!",
    about:
      "IEEE RAS SBC SJCET is a student-driven platform bringing together curious minds passionate about robotics, automation, artificial intelligence, and emerging technologies. Its mission is to create opportunities for students to learn, experiment, innovate, and build through technical sessions, workshops, competitions, and hands-on experiences. Through collaboration and continuous learning, it aims to nurture creativity, practical skills, and a spirit of innovation for shaping the future of robotics.",
    learnMoreUrl: "https://www.ieee-ras.org/",
    execom: [
      {
        name: "Dr. Arun P",
        position: "RAS Chapter Advisor",
        image: "/images/dr-arun-p.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/dr-arun-p",
        imagePosition: "50% 18%",
      },
      {
        name: "Aafna TR",
        position: "Chairperson of RAS",
        image: "/images/aafna-t-r.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/aafna-t-r",
        imagePosition: "50% 42%",
      },
      {
        name: "Alfie Varghese",
        position: "Vice Chair of RAS",
        image: "/images/alfie-varghese.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/alfie-varghese",
        imagePosition: "50% 20%",
      },
      {
        name: "Alna Biju",
        position: "Secretary of RAS",
        image: "/images/alna-biju.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/alna-biju",
        imagePosition: "50% 20%",
      },
    ],
  },
  ias: {
    slug: "ias",
    name: "IEEE Industry Applications Society",
    shortName: "IAS",
    chapterName: "IAS Chapter",
    logo: "/logos/IAS.webp",
    logoWidth: 290,
    logoHeight: 120,
    about:
      "IEEE IAS SBC SJCET is a student-driven technical community that connects engineering knowledge with real-world industrial applications, fostering innovation, practical learning, and professional growth in electrical and industrial technologies. Through technical sessions, workshops, competitions, and hands-on activities, the chapter encourages students to bridge theory with practice. It also inspires members to explore safe, sustainable, reliable, and smart technologies that shape the future of industry.",
    learnMoreUrl: "https://ias.ieee.org/",
    execom: [
      {
        name: "Prof. Sanju Sebastian",
        position: "IAS Chapter Advisor",
        image: "/images/sanju-sebastian.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sanju-sebastian",
        imagePosition: "50% 40%",
      },
      {
        name: "Abhinav Omanakuttan",
        position: "Chairperson of IAS",
        image: "/images/abhinav-omanakuttan.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/abhinav-omanakuttan",
        imagePosition: "50% 42%",
      },
      {
        name: "S Harijit Viswanath",
        position: "Vice Chair of IAS",
        image: "/images/s-harijit-viswanath.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/s-harijit-viswanath",
        imagePosition: "50% 25%",
      },
      {
        name: "Janet Jojo",
        position: "Secretary of IAS",
        image: "/images/janet-jojo.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/janet-jojo",
        imagePosition: "50% 43%",
        imageScale: 2.8,
        imageOrigin: "51% 42%",
      },
    ],
  },
  sight: {
    slug: "sight",
    name: "IEEE SIGHT",
    shortName: "SIGHT",
    chapterName: "SIGHT Chapter",
    logo: "/logos/ieee-sight-logo.webp",
    logoWidth: 310,
    logoHeight: 120,
    about:
      "IEEE SIGHT SBC SJCET brings together students who are passionate about using technology and innovation to address real-world challenges. Its mission is to encourage responsible engineering, community engagement, and sustainable development. Through awareness programs, outreach activities, and collaborative initiatives, the chapter empowers students to turn their technical knowledge into meaningful solutions and create a positive social impact.",
    execom: [
      {
        name: "Dr. Arun P",
        position: "SIGHT Chapter Advisor",
        image: "/images/dr-arun-p.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/dr-arun-p",
        imagePosition: "50% 18%",
      },
      {
        name: "Kritthik Rajeev Nair",
        position: "Chairperson of SIGHT",
        image: "/images/kritthik-rajeev-nair.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/kritthik-rajeev-nair",
        imagePosition: "50% 25%",
      },
      {
        name: "Rijo Shaji",
        position: "Vice Chairperson of SIGHT",
        image: "/images/rijo-shaji.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/rijo-shaji",
        imagePosition: "50% 20%",
      },
      {
        name: "Alan K Albin",
        position: "Secretary of SIGHT",
        image: "/images/alan-k-albin.webp",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/alan-k-albin",
        imagePosition: "50% 18%",
      },
    ],
  },
};

export function isSocietySlug(value: string): value is SocietySlug {
  return (SOCIETY_SLUGS as readonly string[]).includes(value);
}

export function getSocietyBySlug(slug: string): SocietyConfig | undefined {
  return isSocietySlug(slug) ? SOCIETIES[slug] : undefined;
}

export function getSocietiesBySlugs(slugs?: SocietySlug[]): SocietyConfig[] {
  if (!slugs || slugs.length === 0) return [];
  return slugs
    .map((slug) => SOCIETIES[slug])
    .filter((society): society is SocietyConfig => Boolean(society));
}