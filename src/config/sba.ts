export type SbaTier =
  | "sba"
  | "coordinator"
  | "sub-sba"
  | "dept-ambassador"
  | "class-rep";

export interface SbaMember {
  id: number;
  name: string;
  role: string;
  detail: string;
  tier: SbaTier;
  department?: string;
  year?: number;
  image?: string;
  imagePosition?: string;
  imageScale?: number;
  imageOrigin?: string;
}

export interface SbaBatchGroup {
  id: string;
  label: string;
  ambassador: SbaMember;
  classReps: SbaMember[];
}

export interface SbaDepartment {
  id: string;
  title: string;
  subSbaId: number;
  subSbaName: string;
  ambassador?: SbaMember;
  classReps?: SbaMember[];
  batches?: SbaBatchGroup[];
}

export const SBA_HEAD: SbaMember = {
  id: 1,
  name: "Diya Vaishnovi S",
  role: "Student Branch Ambassador",
  detail: "SBA Representative • CSE(CY)",
  tier: "sba",
  department: "CSE(CY)",
  year: 3,
  image: "/SBA/IMG_20261223_211057 - Diya Vaishnovi S.webp",
};

export const SBA_COORDINATORS: SbaMember[] = [
  {
    id: 2,
    name: "Neha Joe",
    role: "SBA Operations Coordinator",
    detail: "ER • Year 2",
    tier: "coordinator",
    department: "ER",
    year: 2,
    image: "/SBA/IMG_2545 - Neha Joe.webp",
  },
  {
    id: 3,
    name: "Bisa Theresa Biju",
    role: "SBA Operations Coordinator",
    detail: "CSE(AI) • Year 2",
    tier: "coordinator",
    department: "CSE(AI)",
    year: 2,
    image: "/SBA/photo - Bisa.webp",
  },
  {
    id: 45,
    name: "Hannah Siby Vadakkeparambil",
    role: "SBA Program Coordinator",
    detail: "ECE • Year 1",
    tier: "coordinator",
    department: "ECE",
    year: 1,
    image: "/SBA/IMG-20261122-WA0001 - HANNAH SIBY.webp",
  },
  {
    id: 46,
    name: "Fathima",
    role: "SBA Program Coordinator",
    detail: "Program Coordinator",
    tier: "coordinator",
    image: "",
  },
];

export const SUB_SBAS: SbaMember[] = [
  {
    id: 4,
    name: "Dalwin Bennet",
    role: "Sub Student Branch Ambassador 1",
    detail: "EC, EE, ER, CIVIL Representative",
    tier: "sub-sba",
    image: "/SBA/IMG-20241001-WA0001(3) - Dalwin Bennat.webp",
  },
  {
    id: 5,
    name: "Christina Claris Siby",
    role: "Sub Student Branch Ambassador 2",
    detail: "CSE A, B, C Representative • Year 4",
    tier: "sub-sba",
    department: "CSE",
    year: 4,
    image: "/SBA/BIJU4975 - CHRISTINA CLARIS SIBY.webp",
  },
  {
    id: 6,
    name: "Saniya Mary Jacob",
    role: "Sub Student Branch Ambassador 3",
    detail: "CSE(AI), AD, CY, Mech Representative • Year 4",
    tier: "sub-sba",
    department: "CSE(CY)",
    year: 4,
    image: "/SBA/IMG-20241010-WA0049(1) - SANIYA MARY.webp",
  },
];

export const SBA_DEPARTMENTS: SbaDepartment[] = [
  {
    id: "cse",
    title: "CSE Department",
    subSbaId: 5,
    subSbaName: "Christina Claris Siby",
    batches: [
      {
        id: "cse-a",
        label: "CSE A",
        ambassador: {
          id: 7,
          name: "Febin Farha",
          role: "CSE A Department Ambassador",
          detail: "CSE A Department Representative • Year 3",
          tier: "dept-ambassador",
          department: "CSE",
          year: 3,
          image: "/SBA/IMG-20251018-WA0050 (1) - febin farha.webp",
        },
        classReps: [
          {
            id: 8,
            name: "Diya K A",
            role: "CSE A First Year Ambassador",
            detail: "Class Ambassador • Year 1",
            tier: "class-rep",
            department: "CSE",
            year: 1,
            image: "/SBA/Photo - Diya K A.webp",
          },
          {
            id: 9,
            name: "Afia S",
            role: "CSE A Second Year Ambassador",
            detail: "Class Ambassador • Year 2",
            tier: "class-rep",
            department: "CSE",
            year: 2,
          },
        ],
      },
      {
        id: "cse-b",
        label: "CSE B",
        ambassador: {
          id: 10,
          name: "Sreya Hrishikesh",
          role: "CSE B Department Ambassador",
          detail: "CSE B Department Representative • Year 3",
          tier: "dept-ambassador",
          department: "CSE-B",
          year: 3,
          image: "/SBA/Sreya - Sreya Hrishikesh.webp",
        },
        classReps: [
          {
            id: 11,
            name: "Aswin Vinod",
            role: "CSE B First Year Ambassador",
            detail: "Class Ambassador • Year 1",
            tier: "class-rep",
            department: "CSE",
            year: 1,
            image: "/SBA/Screenshot_20261107_102610_Gallery - Aswin Vinod.webp",
          },
          {
            id: 12,
            name: "Ahana Shafeek",
            role: "CSE B Second Year Ambassador",
            detail: "Class Ambassador • Year 2",
            tier: "class-rep",
            department: "CSE",
            year: 2,
            image: "/SBA/IMG_20260930_162404 - Ahana Shafeek.webp",
          },
          {
            id: 13,
            name: "Joseph Francis",
            role: "CSE B Third Year Ambassador",
            detail: "Class Ambassador • Year 3",
            tier: "class-rep",
            department: "CSE-B",
            year: 3,
            image: "/SBA/5749f573-b278-43c7-a039-14d907697598 - Joseph Francis.webp",
          },
        ],
      },
      {
        id: "cse-c",
        label: "CSE C",
        ambassador: {
          id: 14,
          name: "Christy Mariam Abraham",
          role: "CSE C Department Ambassador",
          detail: "CSE C Department Representative",
          tier: "dept-ambassador",
          department: "CSE-C",
          image: "/SBA/Screenshot_20261231_114055_Gallery - CHRISTY MARIAM ABRAHAM.webp",
          imagePosition: "50% 50%",
          imageScale: 1.08,
          imageOrigin: "50% 50%",
        },
        classReps: [
          {
            id: 15,
            name: "Halin Binu",
            role: "CSE C First Year Ambassador",
            detail: "Class Ambassador • Year 1",
            tier: "class-rep",
            department: "CSE",
            year: 1,
            image: "/SBA/IMG-20260824-WA0021 - halin binu.webp",
          },
          {
            id: 16,
            name: "Deepu K R",
            role: "CSE C Second Year Ambassador",
            detail: "Class Ambassador • Year 2",
            tier: "class-rep",
            department: "CSE",
            year: 2,
            image: "/SBA/WhatsApp Image 2026-12-06 at 12.12.14 PM - Deepu K R.webp",
          },
          {
            id: 17,
            name: "Anson Joice",
            role: "CSE C Third Year Ambassador",
            detail: "Class Ambassador • Year 3",
            tier: "class-rep",
            department: "CSE",
            year: 3,
            image: "/SBA/1000488526 - Anson Joice.webp",
          },
        ],
      },
    ],
  },
  {
    id: "ece",
    title: "ECE Department",
    subSbaId: 4,
    subSbaName: "Dalwin Bennet",
    ambassador: {
      id: 18,
      name: "Ajai S Cheruvil",
      role: "ECE Department Ambassador",
      detail: "ECE Department Representative",
      tier: "dept-ambassador",
      department: "ECE",
      image: "/SBA/IMG_20241002_222126_900 - Ajai S Cheruvil.webp",
    },
    classReps: [
      {
        id: 19,
        name: "Elizabeth Prince",
        role: "ECE A First Year Ambassador",
        detail: "Class Ambassador • Year 1",
        tier: "class-rep",
        department: "ECE",
        year: 1,
        image: "/SBA/IMG-20261019-WA0100 - Elizabeth Prince.webp",
      },
      {
        id: 20,
        name: "Krishnanunni R",
        role: "ECE A Second Year Ambassador",
        detail: "Class Ambassador (2nd Year ECE) • Year 2",
        tier: "class-rep",
        department: "ECE",
        year: 2,
        image: "/SBA/file_000000008aa482119c052f8915b218cb - KRISHNANUNNI R.webp",
      },
      {
        id: 21,
        name: "Arjun Jinshu",
        role: "ECE A Third Year Ambassador",
        detail: "Student Executive Council • Year 3",
        tier: "class-rep",
        department: "ECE",
        year: 3,
        image: "/SBA/IMG_2728 - ARJUN JINSHU.webp",
      },
      {
        id: 22,
        name: "Karthik Sunil",
        role: "ECE B First Year Ambassador",
        detail: "ECE-B Class Ambassador • Year 1",
        tier: "class-rep",
        department: "ECE",
        year: 1,
        image: "/SBA/42262 - karthik sunil.webp",
      },
    ],
  },
  {
    id: "eee",
    title: "EEE Department",
    subSbaId: 4,
    subSbaName: "Dalwin Bennet",
    ambassador: {
      id: 23,
      name: "Ashna Gervasis",
      role: "EEE Department Ambassador",
      detail: "EEE Department Representative • Year 2",
      tier: "dept-ambassador",
      department: "EEE",
      year: 2,
      image: "/SBA/IMG_20260617_144940095_HDR_PORTRAIT(1) - Ashna Gervasis.webp",
    },
    classReps: [
      {
        id: 24,
        name: "Surabhi S Nair",
        role: "EEE First Year Ambassador",
        detail: "Class Ambassador • Year 4",
        tier: "class-rep",
        department: "EEE",
        year: 4,
        image: "/SBA/128405 - Surabhi S Nair.webp",
      },
      {
        id: 25,
        name: "Jewel G Muricken",
        role: "EEE Second Year Ambassador",
        detail: "Class Ambassador • Year 2",
        tier: "class-rep",
        department: "EEE",
        year: 2,
        image: "/SBA/Edited_Photo - Jewel G Muricken.webp",
      },
    ],
  },
  {
    id: "er",
    title: "ER Department",
    subSbaId: 4,
    subSbaName: "Dalwin Bennet",
    ambassador: {
      id: 26,
      name: "Kuriakose Sebastian",
      role: "ER Department Ambassador",
      detail: "ER Department Representative • Year 3",
      tier: "dept-ambassador",
      department: "ER",
      year: 3,
      image: "/SBA/1000163495 - Kuriakose Sebastian.webp",
    },
    classReps: [
      {
        id: 27,
        name: "Niya Elsa Manu",
        role: "ER First Year Ambassador",
        detail: "Class Ambassador • Year 1",
        tier: "class-rep",
        department: "ER",
        year: 1,
      },
      {
        id: 28,
        name: "Jackson Philip",
        role: "ER Second Year Ambassador",
        detail: "Class Ambassador & Media Intern • Year 2",
        tier: "class-rep",
        department: "ER",
        year: 2,
      },
      {
        id: 29,
        name: "Leya George",
        role: "ER Third Year Ambassador",
        detail: "S5 ER Class Ambassador • Year 3",
        tier: "class-rep",
        department: "ER",
        year: 3,
      },
    ],
  },
  {
    id: "cse-ai",
    title: "CSE (AI) Department",
    subSbaId: 6,
    subSbaName: "Saniya Mary Jacob",
    ambassador: {
      id: 30,
      name: "Nandhana S",
      role: "CSE(AI) Department Ambassador",
      detail: "CSE(AI) Department Representative • Year 3",
      tier: "dept-ambassador",
      department: "CSE(AI)",
      year: 3,
      image: "/SBA/WhatsApp Image 2026-12-11 at 11.32.01 AM - Nandhana Sreenivasan.webp",
    },
    classReps: [
      {
        id: 31,
        name: "Abhinav Aneesh",
        role: "CSE(AI) A First Year Ambassador",
        detail: "Class Ambassador • Year 1",
        tier: "class-rep",
        department: "CSE(AI)",
        year: 1,
        image: "/SBA/file_0000000001f87208b6f570abdac1887f - Abhinav.webp",
      },
      {
        id: 32,
        name: "Amjada Fathima",
        role: "CSE(AI) A Second Year Ambassador",
        detail: "Class Ambassador • Year 2",
        tier: "class-rep",
        department: "CSE(AI)",
        year: 2,
        image: "/SBA/IMG_9296 - Amjada Fathima.webp",
      },
      {
        id: 33,
        name: "Shaleen Elza Siby",
        role: "CSE(AI) A Third Year Ambassador",
        detail: "Class Ambassador • Year 3",
        tier: "class-rep",
        department: "CSE(AI)",
        year: 3,
        image: "/SBA/photo new - Shaleen Elza Siby.webp",
      },
      {
        id: 34,
        name: "Jeffin Joji",
        role: "CSE(AI) B First Year Ambassador",
        detail: "SBA Class Ambassador • Year 1",
        tier: "class-rep",
        department: "CSE(AI)",
        year: 1,
        image: "/SBA/111 - Jeffin Joji.webp",
      },
    ],
  },
  {
    id: "ad",
    title: "AD Department",
    subSbaId: 6,
    subSbaName: "Saniya Mary Jacob",
    ambassador: {
      id: 35,
      name: "Amrutha Biju",
      role: "AD Department Ambassador",
      detail: "AD Department Representative",
      tier: "dept-ambassador",
      department: "AD",
    },
    classReps: [
      {
        id: 36,
        name: "Juana Sara Sojan",
        role: "AD First Year Ambassador",
        detail: "SBA Class Ambassador • Year 1",
        tier: "class-rep",
        department: "AD",
        year: 1,
        image: "/SBA/IMG-20261010-WA0126 - Juana Sojan.webp",
      },
      {
        id: 37,
        name: "Neha Joseph",
        role: "AD Second Year Ambassador",
        detail: "Class Ambassador • Year 2",
        tier: "class-rep",
        department: "AD",
        year: 2,
        image: "/SBA/86ab9738-36ba-4538-b4e8-ce8830578ea2 - Neha Joseph.webp",
      },
    ],
  },
  {
    id: "cy",
    title: "CY Department",
    subSbaId: 6,
    subSbaName: "Saniya Mary Jacob",
    ambassador: {
      id: 38,
      name: "Adarsh J",
      role: "CY Department Ambassador",
      detail: "CSE(CY) Department Representative • Year 2",
      tier: "dept-ambassador",
      department: "CSE(CY)",
      year: 2,
      image: "/SBA/IMG-20260417-WA0031 - Adarsh J.webp",
    },
    classReps: [
      {
        id: 39,
        name: "Kripa Mariya Joy",
        role: "CY First Year Ambassador",
        detail: "Class Ambassador • Year 1",
        tier: "class-rep",
        department: "CSE(CY)",
        year: 1,
        image: "/SBA/Untitled8_20260814224459 - Kripa Mariya Joy.webp",
      },
      {
        id: 40,
        name: "Kasinath K.R",
        role: "CY Second Year Ambassador",
        detail: "Class Ambassador • Year 2",
        tier: "class-rep",
        department: "CSE(CY)",
        year: 2,
        image: "/SBA/01-IMG_3213 - Kasinath kr.webp",
      },
      {
        id: 41,
        name: "Anusree PP",
        role: "CY Third Year Ambassador",
        detail: "Class Ambassador • Year 3",
        tier: "class-rep",
        department: "CSE(CY)",
        year: 3,
        image: "/SBA/IMG-20251021-WA0029 - Anusree Jayaraj.webp",
      },
    ],
  },
  {
    id: "civil-mechanical",
    title: "Civil & Mechanical Departments",
    subSbaId: 4,
    subSbaName: "Dalwin Bennet (Civil) • Saniya Mary Jacob (Mech)",
    ambassador: {
      id: 42,
      name: "Cyril Joseph",
      role: "Civil Department Ambassador",
      detail: "Civil Department Representative",
      tier: "dept-ambassador",
      department: "Civil",
    },
    classReps: [
      {
        id: 43,
        name: "Gauri R Nair",
        role: "Civil First Year Ambassador",
        detail: "Class Ambassador • Year 1",
        tier: "class-rep",
        department: "Civil",
        year: 1,
      },
      {
        id: 44,
        name: "Samuvel Raju",
        role: "Mech Department Ambassador",
        detail: "Mech Department Representative",
        tier: "dept-ambassador",
        department: "Mechanical",
        image: "/SBA/IMG_1344 - Samuel.webp",
        imagePosition: "50% 45%",
        imageScale: 1.18,
        imageOrigin: "50% 45%",
      },
    ],
  },
];
