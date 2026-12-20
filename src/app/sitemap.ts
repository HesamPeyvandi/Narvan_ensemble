import type { MetadataRoute } from "next";
import { getMembers, getPerformances } from "@/lib/data";
import { memberPath } from "@/lib/format";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const shows = (await getPerformances()).filter((p) => !p.id.startsWith("sample-"));
  const members = (await getMembers()).filter((m) => !/^s\d$/.test(m.id));
  return ["", "/members", "/performances", ...members.map(memberPath), ...shows.map((p) => `/performances/${p.slug}`)].map((path) => ({ url: siteUrl + path }));
}
