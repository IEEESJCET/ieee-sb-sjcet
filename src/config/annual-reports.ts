export interface AnnualReportItem {
  year: string;
  title: string;
  size: string | null;
  fileUrl: string | null;
  available: boolean;
}

export const ANNUAL_REPORTS: AnnualReportItem[] = [
  {
    year: "2025 - 2026",
    title: "Annual Branch Report",
    size: "43.6 MB",
    fileUrl:
      "https://drive.google.com/file/d/1wFnvhP3ypEfYqg6wdKZbLwaUQxhFQCKl/view?usp=sharing",
    available: true,
  },
  {
    year: "2024 - 2025",
    title: "Annual Branch Report",
    size: "30MB",
    fileUrl: "https://drive.google.com/drive/home?dmr=1&ec=wgc-drive-hero-goto",
    available: true,
  },
  {
    year: "2023 - 2024",
    title: "Annual Branch Report",
    size: "44MB",
    fileUrl: "https://drive.google.com/file/d/1Wdx8r29klwsLe4FfW4NE9Vp8M8hZUJ-T/view?usp=sharing",
    available: true,
  },
  {
    year: "2022 - 2023",
    title: "Annual Branch Report",
    size: null,
    fileUrl:
      "https://drive.google.com/file/d/1m2dDWOqYk8C3B2Ozw-F9x9ndnLN1M3D5/view?usp=sharing",
    available: true,
  },
];
