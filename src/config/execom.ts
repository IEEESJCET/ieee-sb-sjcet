export interface ExecomMember {
  id: number;
  name: string;
  role: string;
  image?: string;
}

export interface ExecomYearConfig {
  year: string;
  title: string;
  subtitle: string;
  members: ExecomMember[];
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

export const EXECOM_YEARS: Record<string, ExecomYearConfig> = Object.fromEntries(
  EXECOM_YEAR_LIST.map((year) => [year, createDefaultYear(year)])
);
