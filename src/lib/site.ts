// محتوای موقت؛ در فاز ۲ از دیتابیس می‌آید.
export const site = {
  name: "نارون",
  slogan: "ریشه در سختی، شاخه در امید؛ همچو نارون",
  sloganLines: ["ریشه در سختی،", "شاخه در امید؛", "همچو نارون"],
  nav: [
    { href: "/", label: "خانه" },
    { href: "/members", label: "اعضا" },
    { href: "/performances", label: "اجراها" },
  ],
};
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
