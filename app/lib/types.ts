export type ContentItem = {
  id: string;
  type: "research" | "trend";
  source: "user" | "ai";
  title: string;
  summary: string;
  link?: string;
  pdfUrl?: string;
  tag: string;
  date: string;
  addedAt: string;
};
