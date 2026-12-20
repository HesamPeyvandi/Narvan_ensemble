// داده‌ی نمونه: فقط وقتی دیتابیس چیزی برای نمایش ندارد دیده می‌شود.
import type { Member, Performance, Section } from "./data";

export const sampleMembers: Member[] = [
  ["حسام پیوندی", "سنتور", "hesam-peyvandi"], ["نگین زحمتکش", "کمانچه", "negin-zahmatkesh"], ["زهرا قزوینی", "سه‌تار و نی", "zahra-ghazvini"], ["عماد عامری", "تار", "emad-ameri"],
  ["پریا دامغانیان", "تنبک", "paria-damghanian"], ["سبحان قزوینی‌نژاد", "عود", "sobhan-ghazvininejad"], ["میثم سبحانی", "خواننده", "meysam-sobhani"],
].map(([full_name, instrument, slug], i) => ({ id: `s${i}`, slug, full_name, instrument, role_title: "", bio: "", photo_path: null, is_featured: true }));
const show = (slug: string, title: string, performed_on: string, description: string): Performance => ({
  id: slug, slug, title, performed_on, description, venue: "[محل اجرا]", city: "[شهر]", poster_path: null, is_featured: true, performance_categories: null,
});
export const samplePerformances = [
  show("sample-roots", "اجرای نمونه: ریشه‌ها", "2026-02-20", "[متن نمونه] شبی با تصنیف‌ها و قطعه‌های موسیقی ایرانی."),
  show("sample-branches", "اجرای نمونه: شاخه‌ها", "2025-10-10", "[متن نمونه] هم‌نوازی سازهای زهی، بادی و کوبه‌ای."),
];
export const sampleText: Record<string, string> = {
  intro: "نارون گروه موسیقی سنتی ایرانی است؛ هم‌نشینی سنتور، کمانچه، تار، سه‌تار، نی، عود، تنبک و آواز.",
  sponsorship: "[متن نمونه] برای همراهی و حمایت از اجراهای نارون با ما در ارتباط باشید.",
  contact: "برای دعوت به اجرا و همکاری، در اینستاگرام به ما پیام بدهید.",
};
export const sampleSections: Section[] = ["hero", "intro", "members", "upcoming", "performances", "sponsorship", "contact"].map((key) => ({ key, content: {} }));
export const instagram = "https://instagram.com/narvan.ensemble";
export const jobTitle = (instrument: string) => (instrument === "خواننده" ? "خواننده" : `نوازنده‌ی ${instrument}`);
