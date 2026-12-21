export interface ExecomMember {
  id: number;
  name: string;
  role: string;
  image?: string;
  imagePosition?: string;
  imageScale?: number;
  imageOrigin?: string;
  profileUrl?: string;
}

export interface ExecomSection {
  id: string;
  title: string;
  members: ExecomMember[];
}

export interface ExecomYearConfig {
  year: string;
  title: string;
  subtitle: string;
  members: ExecomMember[];
  sections?: ExecomSection[];
}

export const EXECOM_YEAR_LIST = [
  "2018",
  "2019",
  "2020",
  "2021",
  "2022",
  "2023",
  "2024",
  "2025",
  "2026",
] as const;

const DEFAULT_ROLES = [
  "Chairperson",
  "Vice Chairperson",
  "Secretary",
  "Joint Secretary",
  "Treasurer",
  "Webmaster",
];

function createDefaultYear(year: string): ExecomYearConfig {
  return {
    year,
    title: `Execom ${year}`,
    subtitle: `Executive Committee of IEEE Student Branch SJCET Palai for the year ${year}.`,
    members: DEFAULT_ROLES.map((role, index) => ({
      id: index + 1,
      name: "<name>",
      role,
    })),
  };
}

const EXECOM_2026_SECTIONS: ExecomSection[] = [
  {
    id: "core-team",
    title: "Executive Core Team",
    members: [
      {
        id: 1,
        name: "Prof. Sanju Sebastian",
        role: "Branch Councillor",
        image: "/images/sanju-sebastian.webp",
        imagePosition: "50% 40%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sanju-sebastian",
      },
      {
        id: 2,
        name: "Arjun Anil",
        role: "Chairperson",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/arjun-anil",
      },
      {
        id: 3,
        name: "Jeswin Thampichan Joseph",
        role: "Vice Chairperson",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/jeswin-thampichan",
      },
      {
        id: 4,
        name: "Angel John Shaje",
        role: "SB Secretary",
        image: "/images/angel-shaje.webp",
        imagePosition: "50% 18%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/angel-john-shaje",
      },
      {
        id: 5,
        name: "Richa Jils",
        role: "Program Coordinator",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/richa-jils",
      },
      {
        id: 6,
        name: "Joshuva Xaivier",
        role: "Technical Coordinator",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/joshua-xavier-thomas",
      },
      {
        id: 7,
        name: "Alwin Chennamattom Jose",
        role: "Treasurer, ECC",
        image: "/images/alwin-jose.webp",
        imagePosition: "50% 20%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/alwin-jose",
      },
      {
        id: 8,
        name: "Evone Pauly",
        role: "Joint Secretary",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/evone-pauly",
      },
      {
        id: 9,
        name: "Parvathy V Nair",
        role: "MD Lead",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/parvathy-v-nair",
      },
      {
        id: 10,
        name: "Sandra Theresa Sebastian",
        role: "Publicity Coordinator",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sandra-theresa-sebastian",
      },
      {
        id: 11,
        name: "Tims Titus",
        role: "Webmaster",
        image: "/images/tims-tittus.webp",
        imagePosition: "50% 18%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/tims-tittus",
      },
      {
        id: 12,
        name: "Abhijith S",
        role: "Webmaster",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/abhijith-s",
      },
      {
        id: 13,
        name: "S Tippu Sahib",
        role: "Link Representative",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/s-tippu-sahib",
      },
    ],
  },
  {
    id: "cs",
    title: "Computer Society (CS)",
    members: [
      {
        id: 1,
        name: "Prof. Chintu Maria Thomas",
        role: "Computer Society Chapter Advisor",
        image: "/images/chintu-maria-thomas.webp",
        imagePosition: "50% 15%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/chintu-maria-thomas",
      },
      {
        id: 2,
        name: "Amrutha K A",
        role: "Chair",
        image: "/images/amrutha-k-a.webp",
        imagePosition: "50% 62%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/amrutha-k-a",
      },
      {
        id: 3,
        name: "Joe George",
        role: "Vice Chair",
        image: "/images/joe-george.webp",
        imagePosition: "50% 20%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/joe-george",
      },
      {
        id: 4,
        name: "Mia Samson",
        role: "Secretary",
        image: "/images/mia-samson.webp",
        imagePosition: "50% 20%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/mia-samson",
      },
      {
        id: 5,
        name: "Chinmaya Dev",
        role: "Women in Computing",
        image: "/images/chinmaya-dev.webp",
        imagePosition: "50% 20%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/chinmaya-dev",
      },
    ],
  },
  {
    id: "ias",
    title: "Industrial Applications Society (IAS)",
    members: [
      {
        id: 1,
        name: "Prof. Sanju Sebastian",
        role: "Branch Counsellor, IAS & ComSoc Chapter Advisor",
        image: "/images/sanju-sebastian.webp",
        imagePosition: "50% 40%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sanju-sebastian",
      },
      {
        id: 2,
        name: "Abhinav Omanakuttan",
        role: "Chair",
        image: "/images/abhinav-omanakuttan.webp",
        imagePosition: "50% 42%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/abhinav-omanakuttan",
      },
      {
        id: 3,
        name: "S Harijit Viswanath",
        role: "Vice Chair",
        image: "/images/s-harijit-viswanath.webp",
        imagePosition: "50% 25%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/s-harijit-viswanath",
      },
      {
        id: 4,
        name: "Janet Jojo",
        role: "Secretary",
        image: "/images/janet-jojo.webp",
        imagePosition: "50% 43%",
        imageScale: 2.8,
        imageOrigin: "51% 42%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/janet-jojo",
      },
    ],
  },
  {
    id: "ras",
    title: "IEEE Robotics and Automation Society (RAS)",
    members: [
      {
        id: 1,
        name: "Dr. Arun P",
        role: "RAS & SIGHT Chapter Advisor",
        image: "/images/dr-arun-p.webp",
        imagePosition: "50% 18%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/dr-arun-p",
      },
      {
        id: 2,
        name: "Aafna T R",
        role: "Chairperson",
        image: "/images/aafna-t-r.webp",
        imagePosition: "50% 42%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/aafna-t-r",
      },
      {
        id: 3,
        name: "Alfie Varghese",
        role: "Vice Chair",
        image: "/images/alfie-varghese.webp",
        imagePosition: "50% 20%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/alfie-varghese",
      },
      {
        id: 4,
        name: "Alna Biju",
        role: "Secretary",
        image: "/images/alna-biju.webp",
        imagePosition: "50% 20%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/alna-biju",
      },
    ],
  },
  {
    id: "pes",
    title: "IEEE Power & Energy Society (PES)",
    members: [
      {
        id: 1,
        name: "Prof. Shanooga Chandran",
        role: "PES Chapter Advisor",
        image: "/images/shanooga-chandran.webp",
        imagePosition: "50% 18%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/shanooga-chandran",
      },
      {
        id: 2,
        name: "Kevin Geo Saji",
        role: "Chair",
        image: "/images/kevin-geo-saji.webp",
        imagePosition: "50% 20%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/kevin-geo-saji",
      },
      {
        id: 3,
        name: "Devika S Nair",
        role: "Vice Chair",
        image: "/images/devika-s-nair.webp",
        imagePosition: "50% 35%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/devika-s-nair",
      },
      {
        id: 4,
        name: "Neha Rajan",
        role: "Secretary",
        image: "/images/neha-rajan.webp",
        imagePosition: "50% 25%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/neha-rajan",
      },
    ],
  },
  {
    id: "sight",
    title: "IEEE SIGHT",
    members: [
      {
        id: 1,
        name: "Dr. Arun P",
        role: "RAS & SIGHT Chapter Advisor",
        image: "/images/dr-arun-p.webp",
        imagePosition: "50% 18%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/dr-arun-p",
      },
      {
        id: 2,
        name: "Kritthik Rajeev Nair",
        role: "Chairperson",
        image: "/images/kritthik-rajeev-nair.webp",
        imagePosition: "50% 25%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/kritthik-rajeev-nair",
      },
      {
        id: 3,
        name: "Rijo Shaji",
        role: "Vice Chair",
        image: "/images/rijo-shaji.webp",
        imagePosition: "50% 20%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/rijo-shaji",
      },
      {
        id: 4,
        name: "Alan K Albin",
        role: "Secretary",
        image: "/images/alan-k-albin.webp",
        imagePosition: "50% 18%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/alan-k-albin",
      },
    ],
  },
  {
    id: "wie",
    title: "IEEE Women in Engineering (WIE)",
    members: [
      {
        id: 1,
        name: "Prof. Akhila Lakshmi R",
        role: "WIE Chapter Advisor",
        image: "/images/akhila-lakshmi-r.webp",
        imagePosition: "50% 15%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/akhila-lakshmi-r",
      },
      {
        id: 2,
        name: "Annmaria Thankachan",
        role: "Chair",
        image: "/images/annmaria-thankachan.webp",
        imagePosition: "50% 18%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/annmaria-thankachan",
      },
      {
        id: 3,
        name: "Joshna Jojo",
        role: "Vice Chair",
        image: "/images/joshna-jojo.webp",
        imagePosition: "50% 100%",
        imageScale: 1.9,
        imageOrigin: "42.5% 75%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/joshna-jojo",
      },
      {
        id: 4,
        name: "Aiswarya S",
        role: "Secretary",
        image: "/images/aiswarya--s.webp",
        imagePosition: "50% 25%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/aiswarya-varakappallil",
      },
    ],
  },
  {
    id: "comsoc",
    title: "IEEE Communications Society (ComSoc)",
    members: [
      {
        id: 1,
        name: "Prof. Sanju Sebastian",
        role: "Branch Counsellor, IAS & ComSoc Chapter Advisor",
        image: "/images/sanju-sebastian.webp",
        imagePosition: "50% 40%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sanju-sebastian",
      },
      {
        id: 2,
        name: "Aiswarya S",
        role: "Chair",
        image: "/images/aiswarya-s.webp",
        imagePosition: "50% 68%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/aiswarya-s",
      },
      {
        id: 3,
        name: "Lena Annette Wilson",
        role: "Vice Chair",
        image: "/images/lena-annette-wilson.webp",
        imagePosition: "50% 35%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/lena-annette-wilson",
      },
      {
        id: 4,
        name: "Sandra Biju",
        role: "Secretary",
        image: "/images/sandra-biju.webp",
        imagePosition: "50% 30%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sandra-biju",
      },
    ],
  },
  {
    id: "design-team",
    title: "Design Team",
    members: [
      {
        id: 1,
        name: "Lijo Jolly",
        role: "Design Lead",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/lijo-jolly",
      },
      {
        id: 2,
        name: "Jenis Jomy",
        role: "Designer",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/jenis-jomy",
      },
      { id: 3, name: "Dani Geo Sam", role: "Designer" },
      {
        id: 4,
        name: "Sara J Panackal",
        role: "Designer",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sara-j-panackal",
      },
      {
        id: 5,
        name: "Karthika Bensilal",
        role: "Designer",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/karthika-bensilal",
      },
      {
        id: 6,
        name: "Rahul Sarang",
        role: "Designer",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/rahul-sarang",
      },
      {
        id: 7,
        name: "Merin Anna Johns",
        role: "Design Intern",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/merin-anna-johns",
      },
      {
        id: 8,
        name: "Melvin George",
        role: "Design Intern",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/melvin-george",
      },
      {
        id: 9,
        name: "Bobina K Biju",
        role: "Design Intern",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/bobina-k-biju",
      },
      {
        id: 10,
        name: "Amith Daniel",
        role: "Design Intern",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/amith-daniel",
      },
      {
        id: 11,
        name: "Diya Elizabeth Tomy",
        role: "Design Intern",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/diya-elizabeth-tomy",
      },
    ],
  },
  {
    id: "content-team",
    title: "Content Team",
    members: [
      {
        id: 1,
        name: "Devika Jayan",
        role: "Content Team Lead",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/devika-jayan",
      },
      {
        id: 2,
        name: "Alenta Abhilash",
        role: "Proposal Head",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/alenta-abhilash",
      },
      {
        id: 3,
        name: "Sajina Sajimon",
        role: "Newsletter Editor",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/sajina-sajimon",
      },
      {
        id: 4,
        name: "Nya Biju",
        role: "Content Team Member",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/nya-biju",
      },
      {
        id: 5,
        name: "Ganga S",
        role: "Content Team Member",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/ganga-s",
      },
    ],
  },
  {
    id: "media-team",
    title: "Media Team",
    members: [
      {
        id: 1,
        name: "Nithin Jacob",
        role: "Lead",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/nithin-jacob",
      },
      {
        id: 2,
        name: "Johns Jose",
        role: "Media Team Member",
        imagePosition: "50% 0%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/johns-jose",
      },
      {
        id: 3,
        name: "Aben Binu",
        role: "Media Intern",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/aben-binu",
      },
      {
        id: 4,
        name: "Jackson Philip",
        role: "Media Intern",
        imagePosition: "50% 54%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/jackson-philip",
      },
    ],
  },
  {
    id: "web-team",
    title: "Web Team",
    members: [
      {
        id: 1,
        name: "Tims Titus",
        role: "Webmaster",
        image: "/images/tims-tittus.webp",
        imagePosition: "50% 18%",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/tims-tittus",
      },
      {
        id: 2,
        name: "Abhijith S",
        role: "Webmaster",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/abhijith-s",
      },
      {
        id: 3,
        name: "Devi Manoj",
        role: "Developer",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/devi-manoj",
      },
      {
        id: 4,
        name: "Pranav S Nair",
        role: "Developer",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/pranav-s-nair",
      },
    ],
  },
];

export const EXECOM_YEARS: Record<string, ExecomYearConfig> = Object.fromEntries(
  EXECOM_YEAR_LIST.map((year) => {
    if (year === "2026") {
      return [
        year,
        {
          year,
          title: "Execom 2026",
          subtitle:
            "Executive Committee, Society Chapters, Teams & Interns of IEEE Student Branch SJCET Palai for 2026.",
          members: [],
          sections: EXECOM_2026_SECTIONS,
        },
      ];
    }
    return [year, createDefaultYear(year)];
  })
);
