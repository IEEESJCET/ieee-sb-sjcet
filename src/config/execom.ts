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
  columns?: 5 | 6;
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
        image: "/images/Joshua.webp",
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
        image: "/images/parvathi_v_nair.webp",
        imagePosition: "50% 20%",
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
    columns: 6,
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
      {
        id: 3,
        name: "Dani Geo Sam",
        role: "Designer",
        profileUrl: "https://execom-ieee.vercel.app/execom/2026-27/dani-geo-sam",
      },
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

type ExecomMemberInput = Omit<ExecomMember, "id">;

function buildSection(
  id: string,
  title: string,
  members: ExecomMemberInput[],
  columns?: 5 | 6
): ExecomSection {
  return {
    id,
    title,
    ...(columns ? { columns } : {}),
    members: members.map((member, index) => ({
      id: index + 1,
      ...member,
    })),
  };
}

const EXECOM_2025_SECTIONS: ExecomSection[] = [
  buildSection(
    "core-team",
    "Executive Core Team",
    [
      { name: "Prof. Sanju Sebastian", role: "Branch Councillor", imagePosition: "50% 40%", image: "/execom25/prof_sanju_sebastian.webp" },
      { name: "Blesson Karikulammalayil Tomy", role: "Chairperson", image: "/execom25/Blesson_K_Tomy.webp" },
      { name: "Jeswin Thampichan Joseph", role: "Secretary", image: "/execom25/jeswin-thampichan-joseph.webp" },
      { name: "Annette George Padippura", role: "Treasurer", image: "/execom25/Annette_George.webp" },
      { name: "Arjun Anil", role: "Vice Chair", image: "/execom25/arjun-anil.webp" },
      {
        name: "Alwin Chennamattom Jose",
        role: "Technical Coordinator & Link Representative",
      },
      { name: "Aljo Joby", role: "EC Coordinator", image: "/execom25/Aljo.webp" },
      { name: "Annu Robin", role: "Joint Secretary", image: "/execom25/Annu_Robin.webp" },
      { name: "Ayswaryalakshmi R", role: "Program Coordinator", image: "/execom25/Ayswarya.webp" },
      { name: "Parvathy Thankachi", role: "Publicity Coordinator", image: "/execom25/parvathi_t.webp" },
      {
        name: "Tims Tittus",
        role: "Webmaster & First Year Representative",
        imagePosition: "50% 18%",
      },
    ],
    6
  ),
  buildSection("cs", "Computer Society (CS)", [
    { name: "Prof. Jikku Thomas", role: "Chapter Advisor", image: "/execom25/jikku.webp" },
    { name: "Parvathy V Nair", role: "Chairperson", image: "/execom25/parvathi_v_nair.webp", imagePosition: "50% 20%" },
    { name: "Eilin Kennedy", role: "Secretary", image: "/execom25/Eilin.webp" },
    { name: "S Tippu Sahib", role: "Vice Chair" },
    { name: "Minnu Mathew", role: "Women in Computing", image: "/execom25/Minnu_Mathew.webp" },
  ]),
  buildSection("ras", "IEEE Robotics and Automation Society (RAS)", [
    { name: "Prof. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom25/prof_arun_p.webp" },
    { name: "Joshua Xavier Thomas", role: "Chairperson", image: "/execom25/Joshua.webp" },
    { name: "Amrutha K A", role: "Secretary", imagePosition: "50% 62%" },
    { name: "Namita Jolly", role: "Vice Chair", image: "/execom25/Namita_Jolly.webp" },
  ]),
  buildSection("sight", "IEEE SIGHT", [
    { name: "Prof. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom25/prof_arun_p.webp" },
    { name: "Keerthana Vijay", role: "Chairman", image: "/execom25/Keerthana_Vijay.webp" },
    { name: "Avanthika S", role: "Secretary", image: "/execom25/avanthika.webp" },
    { name: "Tims Tittus", role: "Vice Chair", imagePosition: "50% 18%" },
  ]),
  buildSection("ias", "Industrial Applications Society (IAS)", [
    { name: "Prof. Sanju Sebastian", role: "Chapter Advisor", imagePosition: "50% 40%", image: "/execom25/prof_sanju_sebastian.webp" },
    { name: "Sharan S", role: "Chairperson", image: "/execom25/Sharan.webp" },
    { name: "Angel John Shaje", role: "Secretary" },
    { name: "Sandra Theresa Sebastian", role: "Vice Chair" },
  ]),
  buildSection("pes", "IEEE Power & Energy Society (PES)", [
    { name: "Prof. Shanooga Chandran", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom25/prof_shanooga_chandran.webp" },
    { name: "Noyal Mathew Jain", role: "Chairperson", image: "/execom25/Noyal Mathew Jain.webp" },
    { name: "Evone Pauly", role: "Secretary", image: "/execom25/evone_pauly.webp" },
    { name: "Ben Jacob Mathew", role: "Vice Chair", image: "/execom25/Ben_Jacob _Mathew.webp" }]),
  buildSection("wie", "IEEE Women in Engineering (WIE)", [
    { name: "Prof. Akhila Lakshmi R", role: "Chapter Advisor", imagePosition: "50% 15%", image: "/execom25/prof_akhila_lakshmi_r.webp" },
    { name: "Deyona Shaji", role: "Chairperson", image: "/execom25/Deyona_Shaji.webp" },
    { name: "Annmaria Thankachan", role: "Secretary", imagePosition: "50% 18%", image: "/execom25/annmaria_thankachan.webp" },
    { name: "Aafna T R", role: "Vice Chair", imagePosition: "50% 42%", image: "/execom25/aafna_t_r.webp" },
  ]),
  buildSection("comsoc", "IEEE Communications Society (ComSoc)", [
    { name: "Prof. Sanju Sebastian", role: "Chapter Advisor", imagePosition: "50% 40%", image: "/execom25/prof_sanju_sebastian.webp" },
    { name: "Davis Soy", role: "Chairperson", image: "/execom25/Davis Soy.webp" },
    { name: "Devika Jayan", role: "Secretary", image: "/execom25/Devika Jayan.webp" },
    { name: "Arathi Mohan", role: "Vice Chair", image: "/execom25/Arathi_Mohan.webp" },
  ]),
  buildSection("team-leads", "Team Leads", [
    { name: "Cathy Tomson", role: "MD Lead", image: '/execom25/Cathy_Tomson.webp' },
    { name: "Andrea Tresa Tom", role: "Design Lead", image: "/execom25/Andrea_Treasa.webp" },
    { name: "Annu Robin", role: "Content Lead" },
    { name: "Ben Jacob Mathew", role: "Media Team Lead" },
    { name: "Tims Tittus", role: "Web Lead", imagePosition: "50% 18%", image: "/execom25/tims-tittus.webp" },
  ]),
  buildSection("content-team", "Content Team", [
    { name: "Arathi Mohan", role: "Content Writer" },
    { name: "Rijo Shaji", role: "Content Writer", imagePosition: "50% 20%", image: '/execom25/rijo-shaji.webp' },
    { name: "Ron Thomas Roy", role: "Content Writer", image: "/execom25/Ron_Thomas_Roy.webp" },
  ]),
  buildSection("design-team", "Design Team", [
    { name: "Arjun Anil", role: "Designer", image: "/execom25/arjun-anil.webp" },
    { name: "Tom Sibu", role: "Designer", image: "/execom25/Tom.webp" },
    { name: "Lijo Jolly", role: "Designer", image: "/execom25/Lijo.webp" },
    { name: "Anov Byju", role: "Designer", image: "/execom25/Anov.webp" },
  ]), buildSection("media-team", "Media Team", [
    { name: "Anov Byju", role: "Member", image: "/execom25/Anov.webp" },
  ]),
  buildSection("web-team", "Web Team", [
    { name: "Abhijith S", role: "Developer", image: "/execom25/abhijith-s.webp" },
    { name: "Alwin Chennamattom Jose", role: "Developer", image: "/execom25/alwin-jose.webp" },
    { name: "Alex George", role: "Developer", image: "/execom25/Alex.webp" },
  ]),
];

const EXECOM_2024_SECTIONS: ExecomSection[] = [
  buildSection("core-team", "Core Team", [
    { name: "Dr. Madhu Kumar.S", role: "Dean", image: "execom22/Dr. Madhu Kumar.S.webp" },
    { name: "Mr. Sreesh PR", role: "Branch Councillor", image: "/execom24/Sreesh.webp" },
    { name: "Devananda.S", role: "Chairperson", image: "/execom24/Devananda_S.webp" },
    { name: "Blesson Karikummalayil", role: "Secretary", image: "/execom24/Blesson_K_Tomy.webp" },
    { name: "Kavya K A", role: "Treasurer", image: "/execom24/Kavya_K_A.webp" },
    { name: "Ayswaryalakshmi R", role: "Vice Chair", image: "/execom24/Ayswarya.webp" },
    { name: "Abhimanyu J", role: "Technical Coordinator", image: "/execom24/Abimanyu_J.webp" },
    { name: "Aman Kappoore Sabu", role: "EC Coordinator", image: "/execom24/Aman_Kapoor.webp" },
    { name: "Annette George Padippura", role: "Joint Secretary", image: "/execom24/Annette_George.webp" },
    { name: "Seion Shoji Anthony", role: "Link Representative", image: "/execom24/Seion_Shoji.webp" },
    { name: "Aleena Johny", role: "Program Coordinator", image: "/execom24/Aleena_Johny.webp" },
    { name: "Amal A", role: "Publicity Coordinator", image: "/execom24/Amal_A.webp" },
    { name: "Naveen Manu", role: "Activity Coordinator", image: "/execom24/Naveen_Manu.webp" },
    { name: "P Ramanika", role: "Funding Coordinator", image: "/execom24/P_Ramanika.webp" },
    { name: "Albin Sony", role: "Webmaster", image: "/execom24/Albin_Sony.webp" },
  ]),
  buildSection("cs", "Computer Society (CS)", [
    { name: "Prof. Jikku Thomas", role: "Chapter Advisor", image: "/execom24/jikku.webp" },
    { name: "Austin Benny", role: "Chairperson", image: "/execom24/Austin_Bbenny.webp" },
    { name: "Cathy Thomas", role: "Secretary", image: "/execom24/Cathy_Tomson.webp" },
    { name: "Parvathy V Nair", role: "Vice Chair", image: "/execom24/parvathi_v_nair.webp" },
    { name: "Kulsum Fyroos", role: "Women in Computing", image: "/execom24/Kulsum_Fyroos.webp" },
  ]),
  buildSection("ras", "IEEE Robotics and Automation Society (RAS)", [
    { name: "Prof. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom24/dr-arun-p.webp" },
    { name: "Merin Kurian", role: "Chairperson", image: "/execom24/Merin_Kurian.webp" },
    { name: "Sandra Theresa Sebastian", role: "Secretary", image: "/execom24/sandra-theresa-sebastian.webp" },
    { name: "Shaine Thomas", role: "Vice Chair", image: "/execom24/Shaine_Thomas.webp" },
  ]),
  buildSection("sight", "IEEE SIGHT", [
    { name: "Prof. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom24/dr-arun-p.webp" },
    { name: "Thomas Jose Pathinaril", role: "Chairman", image: "/execom24/Thomas_Jose.webp" },
    { name: "Keerthana Vijay", role: "Secretary", image: "/execom24/Keerthana.webp" },
    { name: "Sharan S", role: "Vice Chair", image: "/execom24/Sharan_S.webp" },
  ]),
  buildSection("ias", "Industrial Applications Society (IAS)", [
    { name: "Mr. Sreesh PR", role: "Branch Councillor", image: "/execom24/Sreesh.webp" },
    { name: "Aleena James", role: "Chairperson", image: "/execom24/Aleena_James.webp" },
    { name: "Jeswin Thampichan Jose", role: "Secretary", image: "/execom24/Jeswin Thampichan Joseph.webp" },
    { name: "Abhinav Omanakuttan", role: "Vice Chair", imagePosition: "50% 42%", image: "/execom24/abhinav-omanakuttan.webp" },
  ]),
  buildSection("pes", "IEEE Power & Energy Society (PES)", [
    { name: "Prof. Shanooga Chandran", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom24/shanooga.webp" },
    { name: "Suraj S", role: "Chairperson", image: "/execom24/Suraj.webp" },
    { name: "Davis Soy", role: "Secretary", image: "/execom24/Davis Soy .webp" },
    { name: "Pauls Xavier Puthangady", role: "Vice Chair", image: "/execom24/Pauls_Xavier.webp" },
  ]),
  buildSection("wie", "IEEE Women in Engineering (WIE)", [
    { name: "Prof. Nitha M Biju", role: "Chapter Advisor", image: "/execom24/Nitha_M.webp" },
    { name: "Parvathy Thankachi D", role: "Chairperson", image: "/execom24/parvathi_t.webp" },
    { name: "Deyona Shaji", role: "Secretary", image: "/execom24/Deyona_Shaji.webp" },
    { name: "Shabeeha K P", role: "Vice Chair", image: "/execom24/Shabeeha.webp" },
  ]),
  buildSection("comsoc", "IEEE Communications Society (ComSoc)", [
    { name: "Prof. Sreesh P R", role: "Chapter Advisor", image: "/execom24/Sreesh.webp" },
    { name: "Tissa Mary Anil", role: "Chairperson", image: "/execom24/Tissa_Mary_Anil.webp" },
    { name: "Noyal Mathew Jain", role: "Secretary", image: "/execom24/Noyal Mathew Jain.webp" },
    { name: "Jordin Johns", role: "Vice Chair", image: "/execom24/Jordin.webp" },
  ]),
  buildSection("team-leads", "Team Leads", [
    { name: "Navneeth S V", role: "MD Lead", image: "/execom24/Navneeth.webp" },
    { name: "Neha Manoj", role: "Design Lead", image: "/execom24/Neha_Manoj.webp" },
    { name: "Albbitta Joshy", role: "Content Lead", image: "/execom24/Albitta.webp" },
    { name: "Alen P Aji", role: "Web Lead", image: "/execom24/Alen_P_Aji.webp" },
  ]),
  buildSection("md-team", "Membership Development Team", [
    { name: "Kulsum Fyroos", role: "MD Coordinator", image: "/execom24/Kulsum_Fyroos.webp" },
    { name: "Ben Jacob Mathew", role: "MD Coordinator", image: "/execom24/Ben_Jacob _Mathew .webp" },
    { name: "Joshua Xavier Thomas", role: "MD Coordinator", image: "/execom24/Joshua.webp" },
    { name: "Aljo Joby", role: "MD Coordinator", image: "/execom24/Aljo.webp" },
  ]),
  buildSection("documentation-team", "Documentation Team", [
    { name: "Annu Robin", role: "Content Writer", image: "/execom24/Annu_Robin.webp" },
    { name: "Isabel Thomas", role: "Content Writer", image: "/execom24/Isabel.webp" },
    { name: "Arathi Mohan", role: "Content Writer", image: "/execom24/Arathii.webp" },
  ]),
  buildSection("design-team", "Design Team", [
    { name: "Ajay Varma", role: "Designer", image: "/execom24/Ajay_Varma.webp" },
    { name: "Andrea Tresa Tom", role: "Designer", image: "/execom24/Andrea_Treasa.webp" },
    { name: "Edwin Joseph", role: "Designer", image: "/execom24/Edwin.webp" },
    { name: "Arjun Anil", role: "Designer", image: "/execom24/arjun-anil.webp" },
    { name: "Tims Tittus", role: "Designer", imagePosition: "50% 18%" },
    { name: "Aiswarya S", role: "Designer", image: "/execom24/aiswarya-s.webp" },
  ]),
  buildSection("video-team", "Video Team", [
    { name: "Parvathy V Nair", role: "Video Editor", image: "/execom24/parvathi_v_nair.webp" },
    { name: "Jordin Johns", role: "Video Editor", image: "/execom24/Jordin.webp" },
  ]),
  buildSection("web-team", "Web Team", [
    { name: "Anish V Mathew", role: "Developer", image: "/execom24/Anish_V_Mathew.webp" },
    { name: "Alwin CJ", role: "Developer", image: "/execom24/alwin-jose.webp" },
  ]),
];

const EXECOM_2023_SECTIONS: ExecomSection[] = [
  buildSection("core-team", "Core Team", [
    { name: "Dr. Madhu Kumar.S", role: "Dean", image: "execom22/Dr. Madhu Kumar.S.webp" },
    { name: "Mr. Sreesh PR", role: "Branch Councillor", image: "/execom23/Sreesh.webp" },
    { name: "Akash Vijay", role: "Chairman", image: "/execom23/Akash_Vijay.webp" },
    { name: "Devananda S", role: "Secretary", image: "/execom23/Devananda.S.webp" },
    { name: "Treesa Joseph", role: "Treasurer", image: "/execom23/Treesa_Joseph.webp" },
    { name: "Aleena Johny", role: "Vice Chair", image: "/execom23/Aleena_Johny.webp" },
    { name: "Jayasankar Shyam", role: "Technical Coordinator", image: "/execom23/Jayasankar.webp" },
    { name: "Fahad Salim", role: "EC Coordinator", image: "/execom23/fahd.webp" },
    { name: "Seion Shoji Antony", role: "Joint Secretary", image: "/execom23/Seion_Shoji.webp" },
    { name: "Austin Benny", role: "Link Representative", image: "/execom23/Austin_Benny.webp" },
    { name: "Alwin Salu", role: "Program Coordinator", image: "/execom23/AlwinSalu.webp" },
    { name: "Athul Saji", role: "Publicity Coordinator", image: "/execom23/Athul.webp" },
    { name: "Arnold Shyju", role: "Community Relations Coordinator", image: "/execom23/Arnold.webp" },
    { name: "Antony Senson", role: "Activity Coordinator", image: "/execom23/Antony.webp" },
    { name: "Jose K James", role: "Activity Co-Coordinator", image: "/execom23/JoseKJames.webp" },
    { name: "Tomin Joy", role: "Webmaster", image: "/execom23/Tomin Joy.webp" },
  ]),
  buildSection("cs", "Computer Society (CS)", [
    { name: "Prof. Jikku Thomas", role: "Chapter Advisor", image: "/execom23/jikku.webp" },
    { name: "Cyril K Sony", role: "Chairperson", image: "/execom23/cyril.webp" },
    { name: "Sona Binu", role: "Secretary", image: "/execom23/sona_binu.webp" },
    { name: "Anandu Unnikrishnan", role: "Vice Chair", image: "/execom23/Anandu.webp" },
    { name: "Rese Raju", role: "Women in Computing", image: "/execom23/rose.webp" },
  ]),
  buildSection("ras", "IEEE Robotics and Automation Society (RAS)", [
    { name: "Prof. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom23/dr-arun-p.webp" },
    { name: "Delna K Jose", role: "Chairperson", image: "/execom23/Delna_K_Jose.webp" },
    { name: "Bijo Thomas", role: "Secretary", image: "/execom23/Bijo_Thomas.webp" },
    { name: "Merin Kurian", role: "Vice Chair", image: "/execom23/Merin_Kurian.webp" },
  ]),
  buildSection("sight", "IEEE SIGHT", [
    { name: "Prof. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom23/dr-arun-p.webp" },
    { name: "Abimanyu J", role: "Chairman", image: "/execom23/Abimanyu_J.webp" },
    { name: "Naveen Manu", role: "Secretary", image: "/execom23/Naveen_Manu.webp" },
    { name: "Albitta Joshy", role: "Vice Chair", image: "/execom23/Albitta.webp" },
    { name: "Adithyan S Philip", role: "Project Mentor", image: "/execom23/Adithyan_S_Philip.webp" },
  ]),
  buildSection("ias", "Industrial Applications Society (IAS)", [
    { name: "Prof. Liju Mathew R", role: "Chapter Advisor" },
    { name: "Amal A", role: "Chairperson", image: "/execom23/Amal_A.webp" },
    { name: "Aleena James", role: "Secretary", image: "/execom23/Aleena_James.webp" },
    { name: "Alex S Vanissery", role: "Vice Chair", image: "/execom23/Alex_S_Vanissery.webp" },
  ]),
  buildSection("pes", "IEEE Power & Energy Society (PES)", [
    { name: "Prof. Liju Mathew R", role: "Chapter Advisor" },
    { name: "P Ramanika", role: "Chairperson", image: "/execom23/P_Ramanika.webp" },
    { name: "Navneeth S V", role: "Secretary", image: "/execom23/Navneeth.webp" },
    { name: "Annette George Padippura", role: "Vice Chair", image: "/execom23/Annette_George.webp" },
  ]),
  buildSection("wie", "IEEE Women in Engineering (WIE)", [
    { name: "Prof. Nitha M Biju", role: "Chapter Advisor" },
    { name: "Kavya K A", role: "Chairperson", image: "/execom23/Kavya_K_A.webp" },
    { name: "Tissa Mary Anil", role: "Secretary", image: "/execom23/Tissa_Mary_Anil.webp" },
    { name: "Parvathy Thankachi D", role: "Vice Chair", image: "/execom23/Parvathi.webp" },
  ]),
  buildSection("team-leads", "Team Leads", [
    { name: "Aswin Jeev Johny", role: "MD Lead", image: "/execom23/Aswin_Jeev_Johny.webp" },
    { name: "Akshara Kalathil", role: "Design Lead", image: "/execom23/Aksharakalathil.webp" },
    { name: "Afna Ayshu Jaffin", role: "Design Mentor", image: "/execom23/Afna_Ayshu_Jaffin.webp" },
    {
      name: "Joyal Saji",
      role: "Content Mentor",
      image: "/execom23/Joyal_Saji.webp",
      imagePosition: "50% 0%",
      imageScale: 1.18,
      imageOrigin: "65% 0%",
    },
    { name: "Albin Sony", role: "Web Lead", image: "/execom23/Albin_Sony.webp" },
  ]),
  buildSection("md-team", "Membership Development Team", [
    { name: "Aleena Johny", role: "MD Coordinator", image: "/execom23/Aleena_Johny.webp" },
    { name: "Navneeth S V", role: "MD Coordinator", image: "/execom23/Navneeth.webp" },
    { name: "Suraj S", role: "MD Coordinator", image: "/execom23/suraj.webp" },
    { name: "Merin Kurian", role: "MD Coordinator", image: "/execom23/Merin_Kurian.webp" },
  ]),
  buildSection("documentation-team", "Documentation Team", [
    { name: "Hrudya N Nair", role: "Content Writer", image: "/execom23/Hrudya_N_Nair.webp" },
    { name: "Annette George Padippura", role: "Content Writer", image: "/execom23/Annette_George.webp" },
  ]),
  buildSection("design-team", "Design Team", [
    { name: "Johns Raju", role: "Designer", image: "/execom23/Johns_Raju.webp" },
    { name: "Aman Kappoore", role: "Designer", image: "/execom23/AmanKappoor.webp" },
    { name: "Ayush Krishnan U", role: "Designer", image: "/execom23/Ayush_Krishnan.webp" },
    { name: "Akhil Sabu", role: "Designer", image: "/execom23/Akhil_Sabu.webp" },
    { name: "Merin Cyriac", role: "Designer" },
  ]),
  buildSection("video-team", "Video Team", [
    { name: "Arnold Shyju", role: "Video Editor", image: "/execom23/Arnold.webp" },
    { name: "Bibin Mathew", role: "Video Editor", image: "/execom23/Bibin_Mathew.webp" },
  ]),
  buildSection("web-team", "Web Team", [
    { name: "Jovit Mathew", role: "Developer", image: "/execom23/Jovit_Mathew.webp" },
    { name: "Alen P Aji", role: "Developer" },
  ]),
  buildSection("program-committee", "Program Committee", [
    { name: "Anandu Unnikrishnan", role: "Member", image: "/execom23/Anandu.webp" },
    { name: "Alex S Vanissery", role: "Member", image: "/execom23/Alex_S_Vanissery.webp" },
    { name: "Rese Raju", role: "Member", image: "/execom23/rose.webp" },
    { name: "Bijo Thomas", role: "Member", image: "/execom23/Bijo_Thomas.webp" },
  ]),
];

const EXECOM_2022_SECTIONS: ExecomSection[] = [
  buildSection("core-team", "Core Team", [
    { name: "Dr. Madhu Kumar.S", role: "Dean", image: "/execom22/Dr. Madhu Kumar.S.webp" },
    { name: "Mr. Sreesh PR", role: "Branch Councillor", image: "/execom22/Sreesh.webp" },
    { name: "Jachin Benny Thomas", role: "Chairman", image: "/execom22/jachin.webp" },
    { name: "Akash Vijay", role: "Secretary", image: "/execom22/1651298009941 - Akash Vijay.webp" },
    { name: "Rosa Mariam John", role: "Treasurer", image: "/execom22/rosa.webp" },
    { name: "Raina Raj", role: "Vice Chair", image: "/execom22/raina.webp" },
    { name: "Antony Senson", role: "Technical Coordinator", image: "/execom22/antony.webp" },
    { name: "Akshara Kalathil", role: "EC Coordinator", image: "/execom22/IMG-20220311-WA0055 - Akshara Kalathil.webp" },
    { name: "Treesa Joseph", role: "Joint Secretary", image: "/execom22/_DSC0541 - Treesa Joseph.webp" },
    { name: "Vishnu C R", role: "Link Representative", image: "/execom22/IMG_20220523_213623_517 - Vishnu R Nair.webp" },
    { name: "Ann Susan George", role: "Program Coordinator", image: "/execom22/IMG_20211225_195312-01 - Ann George.webp" },
    { name: "Joel Joby", role: "Publicity Coordinator", image: "/execom22/joel.webp" },
    { name: "Thomas M John", role: "Activity Coordinator", image: "/execom22/thomas.webp" },
    { name: "Rajat Mathew", role: "Community Relations Coordinator", image: "/execom22/zyro-image.png - Rajat Mathew.webp" },
    { name: "Kiran Kurian", role: "Community Relations Coordinator", image: "/execom22/Kiran_Kurian.wepb" },
    { name: "Anu Somarajan", role: "Webmaster", image: "/execom22/ND7_2601_wEFqGp-01 - 17_ECE_Anu Somarajan K.webp" },
  ]),
  buildSection("cs", "Computer Society (CS)", [
    { name: "Prof. Jikku Thomas", role: "Chapter Advisor", image: "/execom22/jikku.webp" },
    { name: "Anitta Emmanuel", role: "Chairperson", image: "/execom22/anitta.webp" },
    { name: "Athul Saji", role: "Secretary", image: "/execom22/athul.webp" },
    { name: "Jose K James", role: "Vice Chair", image: "/execom22/jose - Jose James.webp" },
    { name: "Alenta Joseph", role: "Women in Computing", image: "/execom22/70002E3D-0D7C-4776-BA77-FD1E1551F63B - Alenta Joseph.webp" },
  ]),
  buildSection("ras", "IEEE Robotics and Automation Society (RAS)", [
    { name: "Prof. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom22/dr-arun-p.webp" },
    { name: "Esther Thankam Mathew", role: "Chairperson", image: "/execom22/Me - Esther Mathew.webp" },
    { name: "Delna K Jose", role: "Secretary", image: "/execom22/delna.webp" },
    { name: "Johns Pattara", role: "Vice Chair", image: "/execom22/IMG_20220706_082135 - 33_EC_Johns Pattara.webp" },
    { name: "Krishna Prabha S", role: "Robotics Activity Coordinator", image: "/execom22/Krishna Prabha.webp" },
  ]),
  buildSection("sight", "IEEE SIGHT", [
    { name: "Prof. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom22/dr-arun-p.webp" },
    { name: "Adithyan S Philip", role: "Chairman", image: "/execom22/IMG_1518 - Adithyan S. Philip.webp" },
    { name: "Blessy Babu", role: "Secretary", image: "/execom22/20220705_222222 - Blessy Babu.webp" },
    { name: "Naveen Manu", role: "Vice Chair", image: "/execom22/IMG-20220109-WA0106 - Naveen Manu.webp" },
    { name: "Niveditha P M", role: "Project Mentor", image: "/execom22/niveditha.webp" },
  ]),
  buildSection("ias", "Industrial Applications Society (IAS)", [
    { name: "Prof. Liju Mathew R", role: "Chapter Advisor", image: "/execom22/liju.webp" },
    { name: "Anet Sunny", role: "Chairperson", image: "/execom22/IMG_20211224_000704_687 - Anet Sunny.webp" },
    { name: "Angel Anna Alex", role: "Secretary", image: "/execom22/IMG_20220101_091747_661 - Angel Alex.webp" },
    { name: "Amal A", role: "Vice Chair", image: "/execom22/amal.webp" },
  ]),
  buildSection("pes", "IEEE Power & Energy Society (PES)", [
    { name: "Prof. Liju Mathew R", role: "Chapter Advisor", image: "/execom22/liju.webp" },
    { name: "Alwin Salu", role: "Chairperson", image: "/execom22/1645817323945-01 - Alwin Salu.webp" },
    { name: "Sona Bobby", role: "Secretary", image: "/execom22/Sona Bobby - Sona Bobby.webp" },
    { name: "Sona Treesa Jojo", role: "Vice Chair", image: "/execom22/IMG_20220619_114127_342 - 58 Sona treesa jojo.webp" },
    { name: "Saya Fathima", role: "Women in Power", image: "/execom22/1K3A1009 (1) - Saya Fathima.webp" },
  ]),
  buildSection("wie", "IEEE Women in Engineering (WIE)", [
    { name: "Prof. Nitha M Biju", role: "Chapter Advisor", image: "/execom22/20-nitha2.webp" },
    { name: "Aarya Sara Alex", role: "Chairperson", image: "/execom22/Wie ,Aarya Sara Alex - Aarya Alex.webp" },
    { name: "Albitta Joshy", role: "Secretary", image: "/execom22/InShot_20220304_083352967 - Albitta Joshy.webp" },
    { name: "Kavya K A", role: "Vice Chair", image: "/execom22/IMG_20220706_003344 - Kavya K A.webp" },
  ]),
  buildSection("team-leads", "Team Leads", [
    { name: "Shema Elizabeth Abraham", role: "MD Lead", image: "/execom22/Shema Elizabeth.webp" },
    { name: "Milja Sebastian", role: "Design Mentor", image: "/execom22/milja.webp" },
    { name: "Arnold Shaiju", role: "Video Mentor", image: "/execom22/Arnold Shaiju.webp" },
    { name: "Anupama Moncy", role: "Content Mentor", image: "/execom22/ANUPAMA MONCY THOMAS.webp" },
    { name: "Jayasankar Shyam", role: "Web Lead", image: "/execom22/Jayasankar Shyam.webp" },
  ]),
  buildSection("program-committee", "Program Committee", [
    { name: "Abhimanyu J", role: "Member", image: "/execom22/IMG-20220202-WA0011 - Abimanyu J.webp" },
    { name: "Devananda S", role: "Member", image: "/execom22/DSC_1190 - Devananda Shine.webp" },
    { name: "Aleena Johny", role: "Member", image: "/execom22/IMG_20211126_112417-1 - Aleena Johny.webp" },
    { name: "Anandu Unnikrishnan", role: "Member", image: "/execom22/anandu.webp" },
    { name: "Anns Maria Saji", role: "Member", image: "/execom22/Anns Maria Saji, MDC - Anns Saji.webp" },
    { name: "Jilna Maria C V", role: "Member", image: "/execom22/Jilna - Jilna C V.webp" },
    { name: "Anit Devesiya Kuttikade", role: "Member", image: "/execom22/IMG_20220525_213252_937 - Anit Devesiya.webp" },
    { name: "Afna Ayshu Jaffin", role: "Member", image: "/execom22/Snapchat-1725555073 - Afna Jaffin.webp" },
    { name: "Aswin Jeev Johny", role: "Member", image: "/execom22/Aswin Jeev johny - Aswin jeev johny.webp" },
  ]),
  buildSection("md-team", "Membership Development Team", [
    { name: "Tom C Antony", role: "MD Coordinator", image: "/execom22/IMG-20220515-WA0224 - Tom.C .Antony.webp" },
    { name: "Sandhra Shaji", role: "MD Coordinator", image: "/execom22/InShot_20220509_223655371 - Sandhra Shaji.webp" },
    { name: "Zinz Criz Xavier", role: "MD Coordinator", image: "/execom22/20220108_203104 - Zinz Criz Xavier.webp" },
    { name: "Cyril K Sony", role: "MD Coordinator", image: "/execom22/IMG_20200905_230542 - Cyril Sony.webp" },
    { name: "Sona Binu", role: "MD Coordinator", image: "/execom22/sonabinu.webp" },
    { name: "P Ramanika", role: "MD Coordinator", image: "/execom22/IMG_20220706_184203 - Ramanika.webp" },
  ]),
  buildSection("documentation-team", "Documentation Team", [
    { name: "Jeevan James Wilson", role: "Content Writer", image: "/execom22/Screenshot_20220602-184026_Instagram - Jeevan James Wilson.webp" },
    { name: "Joyal Saji", role: "Content Writer", image: "/execom22/_minephoto_page-0001 - Joyal Saji.webp" },
    { name: "Celina Johney", role: "Content Writer", image: "/execom22/celina photo - Celina Johney.webp" },
  ]),
  buildSection("design-team", "Design Team", [
    { name: "Melissa Manoj", role: "Designer", image: "/execom22/Melissa.webp" },
    { name: "Mathews P Mathew", role: "Designer", image: "/execom22/Pic small - Mathews P Mathew.webp" },
    { name: "Arjun Krishna C V", role: "Designer", image: "/execom22/IMG_0511 cropped - ARJUN KRISHNA.webp" },
  ]),
  buildSection("video-team", "Video Team", [
    { name: "Abhiram Reji", role: "Video Editor", image: "/execom22/ABHIRAM-3.webp" },
    { name: "Bibin Mathew", role: "Video Editor", image: "/execom22/DSC  (3) - Bibin Mathew.webp" },
  ]),
  buildSection("web-team", "Web Team", [
    { name: "Tomin Joy", role: "Web Developer", image: "/execom22/IMG_20220705_212800 - Tomin Joy.webp" },
    { name: "Albin Sony", role: "Web Developer", image: "/execom22/IMG_20211123_130051_281 - Albin Sony.webp" },
    { name: "Therese Siby", role: "Web Developer", image: "/execom22/Therese img - Therese Siby.webp" },
    { name: "Rajat Sandeep", role: "Web Developer", image: "/execom22/rajat sandeep.webp" },
  ]),
];

const EXECOM_2021_SECTIONS: ExecomSection[] = [
  buildSection("core-team", "Core Team", [
    { name: "Dr. Arun P", role: "Branch Counselor", image: "/execom21/dr-arun-p.webp" },
    { name: "Albin Thomas", role: "Chair", image: "/execom21/ALBIN THOMAS.webp" },
    { name: "Tinu Sam", role: "Secretary", image: "/execom21/Tinu Sam.webp" },
    { name: "Niveditha P M", role: "Vice Chair", image: "/execom21/Niveditha P M.webp" },
    { name: "Anupama Moncy Thomas", role: "Joint Secretary", image: "/execom21/ANUPAMA MONCY THOMAS.webp" },
    { name: "Mishell Mariya Joseph", role: "Treasurer", image: "/execom21/Mishell Mariya Joseph.webp" },
    { name: "Abhiraj M S", role: "Link Representative", image: "/execom21/Abhiraj MS.webp" },
    { name: "Jachin Bency Thomas", role: "Program Coordinator", image: "/execom21/Jachin Bency Thomas.webp" },
    { name: "Anjana V M", role: "Activity Coordinator", image: "/execom21/Anjana V M.webp" },
    { name: "Joel Joby", role: "Technical Coordinator", image: "/execom21/Joel Joby.webp" },
    { name: "Afna Ayshu Jaffin", role: "EC Coordinator", image: "/execom21/afna.webp" },
    { name: "Thomas M John", role: "MD Team Lead", image: "/execom21/THOMAS MARUTHUKUNNEL JOHN.webp" },
    { name: "Rosa Mariam John", role: "Design Mentor", image: "/execom21/Rosa Mariam.webp" },
    { name: "Rajat Mathew", role: "Web Lead", image: "/execom21/Rajat M.webp" },
    { name: "Kiran Kurian", role: "Webmaster", image: "/execom21/Kiran Kurian.webp" },
    { name: "Esther Thanakam Mathew", role: "Documentation Lead", image: "/execom21/esther Thankam.webp" },
  ]),
  buildSection("cs", "Computer Society (CS)", [
    { name: "Prof. Sarju S", role: "Chapter Advisor", image: "/execom21/Prof. Sarju S.webp" },
    { name: "Kusanath R", role: "Chairperson", image: "/execom21/Kusanath R.webp" },
    { name: "Anitta Emmanuel", role: "Secretary", image: "/execom21/ANITTA EMMANUEL.webp" },
    { name: "Reenphy George", role: "Vice Chair", image: "/execom21/Reenphy George.webp" },
  ]),
  buildSection("ras", "IEEE Robotics and Automation Society (RAS)", [
    { name: "Dr. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom21/dr-arun-p.webp" },
    { name: "Gokul G Krishnan", role: "Chairperson", image: "/execom21/GOKUL G KRISHNAN.webp" },
    { name: "Shema Elizabeth", role: "Secretary", image: "/execom21/Shema Elizabeth.webp" },
    { name: "Jilna Maria C V", role: "Vice Chair", image: "/execom21/Jilna C V.webp" },
  ]),
  buildSection("sight", "IEEE SIGHT", [
    { name: "Samrat Pradeep", role: "Chair", image: "/execom21/Samrat Pradeep.webp" },
    { name: "Diya Jose", role: "Secretary", image: "/execom21/DIA JOSE.webp" },
    { name: "Athul Saji", role: "Vice Chair", image: "/execom21/Athul Saji.webp" },
    { name: "Nishanth Benny", role: "Project Groups Mentor", image: "/execom21/Nishanth.webp" },
  ]),
  buildSection("ias", "Industrial Applications Society (IAS)", [
    { name: "Mintu Mary Saju", role: "Chairperson", image: "/execom21/MINTU MARY SAJU.webp" },
    { name: "Rinnu Gregory", role: "Secretary", image: "/execom21/Rinnu Georgy.webp" },
    { name: "Anet Sunny", role: "Vice Chair", image: "/execom21/Anet Sunny.webp" },
  ]),
  buildSection("pes", "IEEE Power & Energy Society (PES)", [
    { name: "Prof. Jojin Thomas", role: "Chapter Advisor", image: "/execom21/Prof. Jojin T.webp" },
    { name: "Hanna Susan Mathew", role: "Chairperson", image: "/execom21/Hanna Mathew.webp" },
    { name: "Saya Fathima", role: "Secretary", image: "/execom21/Saya Fathima.webp" },
    { name: "Dennis Raju", role: "Vice Chair", image: "/execom21/Dennis Raju.webp" },
  ]),
  buildSection("wie", "IEEE Women in Engineering (WIE)", [
    { name: "Prof. Nitha M Biju", role: "Affinity Group Advisor", image: "/execom21/Prof. Nitha M.webp" },
    { name: "Ann Susan George", role: "Chairperson", image: "/execom21/ANN SUSAN GEORGE.webp" },
    { name: "Raina Raj", role: "Secretary", image: "/execom21/Raina Raj.webp" },
    { name: "Aarya Sara Alex", role: "Vice Chair", image: "/execom21/Aarya.webp" },
  ]),
  buildSection("md-team", "Membership Development Team", [
    { name: "Krishna Prabha S", role: "MD Coordinator", image: "/execom21/Krishna Prabha.webp" },
    { name: "Anns Mariya", role: "MD Coordinator", image: "/execom21/ANNS MARIA SAJI.webp" },
    { name: "Sona Treesa Jojo", role: "MD Coordinator", image: "/execom21/Sona Jojo.webp" },
    { name: "Nithya Prasannan", role: "MD Coordinator", image: "/execom21/Nithya Prasannan.webp" },
    { name: "Treesa Joseph", role: "MD Coordinator", image: "/execom21/Treesa Joseph.webp" },
  ]),
  buildSection("documentation-team", "Documentation Team", [
    { name: "Anit D K", role: "Content Writer", image: "/execom21/Anit D K.webp" },
    { name: "Noel Thomas", role: "Content Writer", image: "/execom21/Noel Thomas.webp" },
    { name: "Akash Vijay", role: "Content Writer", image: "/execom21/Akash Vijay.webp" },
  ]),
  buildSection("design-team", "Design Team", [
    { name: "Milja Sebastin", role: "Designer", image: "/execom21/MILJA SEBASTIAN.webp" },
    { name: "Sona Bobby", role: "Designer", image: "/execom21/SONA BOBBY.webp" },
    { name: "Aswin Jeev Johny", role: "Designer", image: "/execom21/Aswin Jeev Johny.webp" },
    { name: "Deepu Sasi", role: "Designer", image: "/execom21/Deepu Sasi.webp" },
    { name: "Alwin Salu", role: "Designer", image: "/execom21/alwin_salu.webp" },
  ]),
  buildSection("video-team", "Video Team", [
    { name: "Antony Senson", role: "Video Editor", image: "/execom21/Antony Senson.webp" },
    { name: "Arnold Shaiju", role: "Video Editor", image: "/execom21/Arnold Shaiju.webp" },
  ]),
  buildSection("web-team", "Web Team", [
    { name: "Adithyan S Philip", role: "Web Designer", image: "/execom21/Adithyan S Philip.webp" },
    { name: "Anu Somarajan", role: "Web Designer", image: "/execom21/Anu Somarajan K.webp" },
    { name: "Jayasankar Shyam", role: "Web Designer", image: "/execom21/Jayasankar Shyam.webp" },
  ]),
];

const EXECOM_2020_SECTIONS: ExecomSection[] = [
  buildSection("core-team", "Core Team", [
    { name: "Dr. Arun P", role: "Branch Counselor", imagePosition: "50% 18%", image: "/execom21/dr-arun-p.webp" },
    { name: "Jen K Jennings", role: "Chairperson", image: "/execom20/Jen K Jennings.webp" },
    { name: "Tinu Sam", role: "Vice Chairperson", image: "/execom20/Tinu Sam.webp" },
    { name: "Treesa Mary Joseph", role: "Secretary", image: "/execom20/Treesa Mary.webp" },
    { name: "Niveditha P M", role: "Joint Secretary", image: "/execom20/Nivedita PM.webp" },
    { name: "Shinu Shaju", role: "Treasurer", image: "/execom20/Shinu Shaji.webp" },
    { name: "Krishna Prabha S", role: "Link Representative", image: "/execom20/Krishna Prabha.webp" },
    { name: "Roop Saji", role: "Program Coordinator", image: "/execom20/Roop Saji.webp" },
    { name: "Romal Roy", role: "Technical Coordinator", image: "/execom20/Romal Roy.webp" },
    { name: "Rosa Mariam John", role: "EC Coordinator", image: "/execom20/Rosa Mariam.webp" },
  ]),
  buildSection("cs", "Computer Society (CS)", [
    { name: "Prof. Sarju S", role: "Chapter Advisor", image: "/execom20/Prof. Sarju S.webp" },
    { name: "Justin Johny Mathew", role: "Chairperson", image: "/execom20/Justin Johny.webp" },
    { name: "Mishell Mariya Joseph", role: "Secretary", image: "/execom20/Mishell Mariya.webp" },
    { name: "Anjana V M", role: "Technical Coordinator", image: "/execom20/Anjana VM.webp" },
  ]),
  buildSection("ras", "IEEE Robotics and Automation Society (RAS)", [
    { name: "Dr. Arun P", role: "Chapter Advisor", imagePosition: "50% 18%", image: "/execom20/dr-arun-p.webp" },
    { name: "Nishanth Benny", role: "Chairperson", image: "/execom20/Nishanth Benny.webp" },
    { name: "Rona Mariam Shaji", role: "Secretary", image: "/execom20/Rona Mariam Shaji.webp" },
    { name: "Jachin Bency Thomas", role: "Technical Coordinator", image: "/execom20/Jachin Thomas.webp" },
    { name: "Thomas M John", role: "Robotics Activity Coordinator", image: "/execom20/Thomas M John.webp" },
  ]),
  buildSection("ias", "Industrial Applications Society (IAS)", [
    { name: "Prof. Jojin Thomas", role: "Chapter Advisor", image: "/execom20/Prof. Jojin T.webp" },
    { name: "Arsha Roy", role: "Chairperson", image: "/execom20/Arsha Roy.webp" },
    { name: "Mintu Mary Saju", role: "Secretary", image: "/execom20/Mintu Mary .webp" },
    { name: "Abhiraj M S", role: "Technical Coordinator", image: "/execom20/Abhiraj M S.webp" },
  ]),
  buildSection("pes", "IEEE Power & Energy Society (PES)", [
    { name: "Prof. Jojin Thomas", role: "Chapter Advisor", image: "/execom20/Prof. Jojin T.webp" },
    { name: "Albin Thomas", role: "Chairperson", image: "/execom20/Albin Thomas.webp" },
    { name: "Hanna Susan Mathew", role: "Secretary", image: "/execom20/Hanna Susan.webp" },
    { name: "Samrat Pradeep", role: "Technical Coordinator", image: "/execom20/Samrat Pradeep.webp" },
  ]),
  buildSection("wie", "IEEE Women in Engineering (WIE)", [
    { name: "Prof. Nitha M Biju", role: "Affinity Group Advisor", image: "/execom20/Prof. Nitha M.webp" },
    { name: "Hanna Reni George", role: "Chairperson", image: "/execom20/Hanna Reni George.webp" },
    { name: "Dona S Plavelil", role: "Secretary", image: "/execom20/Dona S.webp" },
    { name: "Ann Susan George", role: "Technical Coordinator", image: "/execom20/Ann Susan George.webp" },
  ]),
  buildSection("md-team", "Membership Development Team", [
    { name: "Gokul G Krishnan", role: "MD Team Lead", image: "/execom20/Gokul G.webp" },
    { name: "Rinnu Gregory", role: "MD Coordinator", image: "/execom20/Rinnu Georgy.webp" },
    { name: "Shema Elizabeth", role: "MD Coordinator", image: "/execom20/Shema Elizabeth.webp" },
  ]),
  buildSection("documentation-team", "Documentation Team", [
    { name: "Diya Jose", role: "Content Writer", image: "/execom20/Diya Jose.webp" },
    { name: "Elizabeth Teena Lalu", role: "Content Writer", image: "/execom20/Elizabeth Teena Lalu.webp" },
    { name: "Jilna Maria C V", role: "Content Writer", image: "/execom20/Jilna C V.webp" },
  ]),
  buildSection("design-team", "Design Team", [
    { name: "Santhosh Thomas", role: "Design Lead", image: "/execom20/santhosh  .webp" },
    { name: "Anit D K", role: "Designer", image: "/execom20/Anit D K.webp" },
  ]),
  buildSection("web-team", "Web Team", [
    { name: "Rithin Jose", role: "Web Lead", image: "/execom20/rithja.webp" },
    { name: "Rajat Mathew", role: "Webmaster", image: "/execom20/Rajat M.webp" },
    { name: "Anitta Emmanuel", role: "Webmaster", image: "/execom20/Anitta Emmanuel.webp" },
  ]),
];

const EXECOM_2019_SECTIONS: ExecomSection[] = [
  buildSection("core-team", "Core Team", [
    { name: "Dr. Arun P", role: "Branch Counselor", imagePosition: "50% 18%", image: "/execom19/dr-arun-p.webp" },
    { name: "Vishnu K Kumar", role: "Chairperson", image: "/execom19/Vishnu K.webp" },
    { name: "Arsha Roy", role: "Vice Chairperson", image: "/execom19/Arsha Roy.webp" },
    { name: "Angitha Maria Mathew", role: "Secretary", image: "/execom19/angitha.webp" },
    { name: "Rona Mariam Shaji", role: "Joint Secretary", image: "/execom19/Rona Mariam Shaji.webp" },
    { name: "Adorn Kurian", role: "Treasurer", image: "/execom19/adorn.webp" },
    { name: "Nishant Benny", role: "Link Representative", image: "/execom19/Nishanth Benny.webp" },
    { name: "Jen K Jennings", role: "Program Coordinator", image: "/execom19/Jen K Jennings.webp" },
    { name: "Elias George", role: "Technical Coordinator", image: "/execom19/Elias G.webp" },
    { name: "Kevin Jaison", role: "Activity Coordinator", image: "/execom19/Kevin.webp" },
    { name: "Jobson P Varghese", role: "EC Coordinator", image: "/execom19/Jobson.webp" },
    { name: "Smrithi P Paul", role: "MD Coordinator", image: "/execom19/Smrithi P Paul.webp" },
    { name: "Mihil Jose", role: "Webmaster", image: "/execom19/Mihil Jose.webp" },
  ]),
  buildSection("cs", "Computer Society (CS)", [
    { name: "Prof. Sarju S", role: "Chapter Advisor", image: "/execom19/Prof. Sarju S.webp" },
    { name: "Shinu Shaju", role: "Chairperson", image: "/execom19/shinu.webp" },
    { name: "Rithin Jose", role: "Secretary", image: "/execom19/rithja.webp" },
    { name: "Romal Roy", role: "Technical Coordinator", image: "/execom19/Romal Roy.webp" },
    { name: "Mishell Mariya Joseph", role: "CS MDC", image: "/execom19/Mishell Mariya.webp" },
  ]),
  buildSection("ias", "Industrial Applications Society (IAS)", [
    { name: "Prof. Jojin Thomas", role: "Chapter Advisor", image: "/execom19/Prof. Jojin T.webp" },
    { name: "Criss Shaji", role: "Chairperson", image: "/execom19/Criss Shaji.webp" },
    { name: "Riya Roy", role: "Secretary", image: "/execom19/Riya.webp" },
    { name: "Rishabh Baiju", role: "Technical Coordinator", image: "/execom19/Rishabh.webp" },
    { name: "Treesa Mary Joseph", role: "IAS MDC", image: "/execom19/Treesa Mary.webp" },
  ]),
  buildSection("pes", "IEEE Power & Energy Society (PES)", [
    { name: "Prof. Jojin Thomas", role: "Chapter Advisor", image: "/execom19/Prof. Jojin T.webp" },
    { name: "Pious James", role: "Chairperson", image: "/execom19/Pious.webp" },
    { name: "Aiswarya S", role: "Secretary", image: "/execom19/Aiswarya S.webp" },
    { name: "Alby M Antony", role: "Technical Coordinator", image: "/execom19/Alby.webp" },
    { name: "Albin Thomas", role: "PES MDC", image: "/execom19/Albin Thomas.webp" },
  ]),
  buildSection("wie", "IEEE Women in Engineering (WIE)", [
    { name: "Jasmine Joseph", role: "Chairperson", image: "/execom19/jasmine.webp" },
    { name: "Roshni P Sajan", role: "Secretary", image: "/execom19/Roshni.webp" },
    { name: "Gokul G Krishnan", role: "Technical Coordinator", image: "/execom19/Gokul G.webp" },
    { name: "Tinu Sam", role: "WIE MDC", image: "/execom19/Tinu Sam.webp" },
  ]),
];

const EXECOM_2018_SECTIONS: ExecomSection[] = [
  buildSection("core-team", "Core Team", [
    { name: "Dr. Arun P", role: "Branch Counselor", imagePosition: "50% 18%", image: "/excom18/dr-arun-p.webp" },
    { name: "Akshay Ajith", role: "Chairperson", image: "/excom18/akshay.webp" },
    { name: "Adorn Kurian", role: "Vice Chairperson", image: "/excom18/adorn.webp" },
    { name: "Tessin Treesa", role: "Secretary", image: "/excom18/tessin.webp" },
    { name: "Angitha Maria", role: "Joint Secretary", image: "/excom18/angitha.webp" },
    { name: "Poly Ben Antony", role: "Treasurer", image: "/excom18/poly.webp" },
    { name: "Shinu Shaju", role: "Link Representative", image: "/excom18/shinu.webp" },
    { name: "Akhil Francis", role: "Program Coordinator", image: "/excom18/akhil.webp" },
    { name: "Sanjo Siby", role: "Technical Coordinator", image: "/excom18/sanjo.webp" },
    { name: "Elsa Cherian", role: "EC Coordinator", image: "/excom18/elsa.webp" },
    { name: "Anna Tomy", role: "MD Coordinator", image: "/excom18/anna.webp" },
    { name: "Vishnu K", role: "ATC", image: "/excom18/vishnu2.webp" },
  ]),
  buildSection("cs", "Computer Society (CS)", [
    { name: "Agin Sebastian", role: "Chairperson", image: "/excom18/agin.webp" },
    { name: "Joseph Sanchin", role: "Secretary", image: "/excom18/joseph.webp" },
  ]),
  buildSection("ias", "Industrial Applications Society (IAS)", [
    { name: "Dennis", role: "Chairperson", image: "/excom18/dennis.webp" },
  ]),
  buildSection("pes", "IEEE Power & Energy Society (PES)", [
    { name: "Sanjo Siby", role: "Chairperson", image: "/excom18/sanjo.webp" },
    { name: "Sajan Joseph", role: "Secretary", image: "/excom18/sajan2.webp" },
  ]),
  buildSection("wie", "IEEE Women in Engineering (WIE)", [
    { name: "Ashitha Annu Andrews", role: "Chairperson", image: "/excom18/ashitha.webp" },
    { name: "Ashna Saji", role: "Secretary", image: "/excom18/ashna.webp" },
    { name: "Jasmine Joseph", role: "Technical Secretary", image: "/excom18/jasmine.webp" },
    { name: "Alen Raju", role: "MD Coordinator", image: "/excom18/alen.webp" },
  ]),
];

const EXECOM_YEAR_SECTIONS: Record<
  (typeof EXECOM_YEAR_LIST)[number],
  { subtitle: string; sections: ExecomSection[] }
> = {
  "2026": {
    subtitle:
      "Executive Committee, Society Chapters, Teams & Interns of IEEE Student Branch SJCET Palai for 2026.",
    sections: EXECOM_2026_SECTIONS,
  },
  "2025": {
    subtitle:
      "Executive Committee, Society Chapters & Teams of IEEE Student Branch SJCET Palai for 2025.",
    sections: EXECOM_2025_SECTIONS,
  },
  "2024": {
    subtitle:
      "Executive Committee, Society Chapters & Teams of IEEE Student Branch SJCET Palai for 2024.",
    sections: EXECOM_2024_SECTIONS,
  },
  "2023": {
    subtitle:
      "Executive Committee, Society Chapters & Teams of IEEE Student Branch SJCET Palai for 2023.",
    sections: EXECOM_2023_SECTIONS,
  },
  "2022": {
    subtitle:
      "Executive Committee, Society Chapters & Teams of IEEE Student Branch SJCET Palai for 2022.",
    sections: EXECOM_2022_SECTIONS,
  },
  "2021": {
    subtitle:
      "Executive Committee, Society Chapters & Teams of IEEE Student Branch SJCET Palai for 2021.",
    sections: EXECOM_2021_SECTIONS,
  },
  "2020": {
    subtitle:
      "Executive Committee, Society Chapters & Teams of IEEE Student Branch SJCET Palai for 2020.",
    sections: EXECOM_2020_SECTIONS,
  },
  "2019": {
    subtitle:
      "Executive Committee & Society Chapters of IEEE Student Branch SJCET Palai for 2019.",
    sections: EXECOM_2019_SECTIONS,
  },
  "2018": {
    subtitle:
      "Executive Committee & Society Chapters of IEEE Student Branch SJCET Palai for 2018.",
    sections: EXECOM_2018_SECTIONS,
  },
};

export const EXECOM_YEARS: Record<string, ExecomYearConfig> = Object.fromEntries(
  EXECOM_YEAR_LIST.map((year) => {
    const config = EXECOM_YEAR_SECTIONS[year];
    return [
      year,
      {
        year,
        title: `Execom ${year}`,
        subtitle: config.subtitle,
        members: [],
        sections: config.sections,
      },
    ];
  })
);
