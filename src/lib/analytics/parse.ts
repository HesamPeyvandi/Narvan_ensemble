// تشخیص دستگاه، سیستم‌عامل، مرورگر و منبع ورود از اطلاعات درخواست (بدون کتابخانه‌ی اضافه)
export const isBot = (ua: string) => !ua || /bot|crawl|spider|slurp|lighthouse|pagespeed|headless|preview|facebookexternalhit|whatsapp|curl|wget|python|monitor|uptime/i.test(ua);

export function parseUA(ua: string) {
  const device = /ipad|tablet|android(?!.*mobile)/i.test(ua) ? "tablet" : /mobi|iphone|ipod|android/i.test(ua) ? "mobile" : "desktop";
  const os = /iphone|ipad|ipod/i.test(ua) ? "iOS" : /android/i.test(ua) ? "Android" : /windows/i.test(ua) ? "Windows" : /mac os/i.test(ua) ? "macOS" : /linux/i.test(ua) ? "Linux" : "سایر";
  const browser = /instagram/i.test(ua) ? "Instagram" : /telegram/i.test(ua) ? "Telegram" : /samsungbrowser/i.test(ua) ? "Samsung" : /edg\//i.test(ua) ? "Edge" : /opr\/|opera/i.test(ua) ? "Opera"
    : /firefox|fxios/i.test(ua) ? "Firefox" : /chrome|crios/i.test(ua) ? "Chrome" : /safari/i.test(ua) ? "Safari" : "سایر";
  return { device, os, browser };
}

export function classifySource(referrer: string, utmSource: string, ua: string, selfHost: string) {
  let host = "";
  try { host = referrer ? new URL(referrer).hostname.replace(/^www\./, "") : ""; } catch { host = ""; }
  // ارجاع داخلی (مثلاً بارگذاری دوباره‌ی صفحه) منبع جدید حساب نمی‌شود
  if (host && host === selfHost.split(":")[0] && !utmSource) return { source: "", ref_host: "" };
  const s = `${utmSource} ${host} ${referrer}`.toLowerCase();
  const source = /instagram/.test(s) || /instagram/i.test(ua) ? "instagram" : /telegram|t\.me/.test(s) || /telegram/i.test(ua) ? "telegram"
    : /google|googlequicksearchbox/.test(s) ? "google" : /bing|duckduckgo|yahoo|yandex/.test(host) ? "search" : utmSource ? "campaign" : host ? "other" : "direct";
  return { source, ref_host: host };
}
