export interface NewsletterItem {
  id: number;
  title?: string;
  edition?: string;
  image?: string;
  alt?: string;
  fileUrl?: string;
}

export const LATEST_NEWSLETTER: NewsletterItem = {
  id: 1,
  edition: "2025 - 2026",
  title: "Newsletter 2025-2026",
  fileUrl: "https://drive.google.com/drive/recent",
};

export const NEWSLETTERS: NewsletterItem[] = [
  LATEST_NEWSLETTER,
  {
    id: 2,
    edition: "2024 - 2025",
    title: "Newsletter 2024-2025",
    fileUrl:
      "https://drive.google.com/file/d/1QmRul8ict6nxDjjhclurcz9kUjyzEjbA/view?usp=sharing",
  },
];
