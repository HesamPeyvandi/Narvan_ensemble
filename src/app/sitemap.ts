import type { MetadataRoute } from "next";
import { getMembers, getPerformances } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const shows = (await getPerformances()).filter((p) => !p.id.startsWith("sample-"));
  const members = (await getMembers()).filter((m) => !/^s\d$/.test(m.id));
  return ["", "/members", "/performances", ...members.map((m) => `/members/${m.id}`), ...shows.map((p) => `/performances/${p.slug}`)].map((path) => ({ url: siteUrl + path }));
}
