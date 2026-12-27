const paths: Record<string, string> = {
  dashboard: "M3 11l9-8 9 8M5 10v10h14V10",
  members: "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 4a4 4 0 010 7M18 15c2.5.5 4 2.5 4 6",
  performances: "M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z",
  categories: "M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01",
  "media-categories": "M3 5h18v14H3zM3 16l5-5 5 5 3-3 5 5",
  home: "M3 4h18v16H3zM3 9h18M9 9v11",
  settings: "M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0M16 4v4M8 10v4M18 16v4",
  upcoming: "M7 3v4M17 3v4M3 9h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2zM12 13v4l2 1",
  analytics: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  site: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  logout: "M10 4H4v16h6M16 8l4 4-4 4M20 12H9",
};
export const Icon = ({ name }: { name: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
