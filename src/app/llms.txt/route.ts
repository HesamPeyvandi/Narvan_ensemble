import { getMembers, getSections, getSettings, getUpcoming } from "@/lib/data";
import { faDate, memberPath } from "@/lib/format";
import { instagram, jobTitle, sampleText } from "@/lib/sample";
import { siteUrl } from "@/lib/site";

export const revalidate = 3600;

// خلاصه‌ی ساده‌ی سایت برای دستیارهای هوش مصنوعی (استاندارد llms.txt)
export async function GET() {
  const [members, sections, settings, upcoming] = await Promise.all([getMembers(), getSections(), getSettings(), getUpcoming()]);
  const intro = sections.find((s) => s.key === "intro")?.content.text || sampleText.intro;
  const ig = /^https:\/\//.test(settings.instagram ?? "") ? settings.instagram : instagram;
  const lines = [
    "# گروه موسیقی نارون (Narvan Ensemble)",
    "",
    `> ${settings.description || intro}`,
    "",
    "نارون یک گروه موسیقی سنتی ایرانی است.",
    "",
    "## اعضای گروه",
    ...members.map((m) => `- [${m.full_name}](${siteUrl}${memberPath(m)}): ${jobTitle(m.instrument)}${m.bio ? ` — ${m.bio.replace(/\s+/g, " ")}` : ""}`),
    "",
    ...(upcoming.length ? ["## اجراهای پیشِ رو", ...upcoming.map((e) => `- ${e.title}: ${faDate(new Date(e.starts_at))}${e.venue ? `، ${e.venue}` : ""}${e.city ? `، ${e.city}` : ""}`), ""] : []),
    "## پیوندها",
    `- [صفحه‌ی اصلی](${siteUrl})`,
    `- [اعضا](${siteUrl}/members)`,
    `- [آرشیو اجراها](${siteUrl}/performances)`,
    `- [اینستاگرام](${ig})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
