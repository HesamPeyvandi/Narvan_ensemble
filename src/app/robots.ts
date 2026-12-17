import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// ربات‌های جست‌وجو و دستیارهای هوش مصنوعی صراحتاً اجازه‌ی خواندن سایت را دارند
const bots = ["Googlebot", "Bingbot", "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: bots, allow: "/", disallow: "/admin" }, { userAgent: "*", allow: "/", disallow: "/admin" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
