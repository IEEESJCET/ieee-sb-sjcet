export interface SocietyConfig {
  slug: string;
  name: string;
  shortName: string;
  chapterName: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  tagline?: string;
  about?: string;
}

export const SOCIETIES: Record<string, SocietyConfig> = {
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
  },
  comsoc: {
    slug: "comsoc",
    name: "IEEE Communications Society",
    shortName: "COMSOC",
    chapterName: "COMSOC Chapter",
    logo: "/logos/comsoc-black.svg",
    logoWidth: 320,
    logoHeight: 120,
    about:
      "IEEE ComSoc is the leading global organization dedicated to advancing communication technologies. With over 30,000 members worldwide, it serves as a trusted source for information, networking, and professional development for researchers, engineers, educators, and industry professionals. Our mission is to promote the advancement of communication systems and technologies and support the professional growth of our members. Through conferences, publications, and educational programs, we provide a platform for innovation, collaboration, and leadership in the field of communications.",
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
  },
};