export interface NewsletterItem {
  id: number;
  title?: string;
  image?: string;
  alt?: string;
}

export const NEWSLETTERS: NewsletterItem[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  title: "<evnt name & details>",
}));
