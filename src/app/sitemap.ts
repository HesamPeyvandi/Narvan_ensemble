import type { MetadataRoute } from "next";
import { getPerformances } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const shows = (await getPerformances()).filter((p) => !p.id.startsWith("sample-"));
  return ["", "/members", "/performances", ...shows.map((p) => `/performances/${p.slug}`)].map((path) => ({ url: siteUrl + path }));
}
