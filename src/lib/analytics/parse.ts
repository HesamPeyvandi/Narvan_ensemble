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

// مدل دستگاه و نسخه‌ی سیستم‌عامل. اندروید و ویندوز از Client Hints کروم می‌آید؛ آیفون مدل دقیق را اعلام نمی‌کند.
export function deviceInfo(ua: string, hintModel: string, hintVersion: string) {
  const code = hintModel.replace(/[^\w +().-]/g, "").trim().slice(0, 32);
  const brand = /^SM-/i.test(code) ? "Samsung" : /^Pixel/i.test(code) ? "Google" : /^(CPH|PH[A-Z]\d)/.test(code) ? "OPPO/OnePlus" : /^RMX/.test(code) ? "Realme"
    : /^(M2\d{3}|2\d{3,}[A-Z]|Redmi|POCO|Mi )/i.test(code) ? "Xiaomi" : "";
  const model = /ipad/i.test(ua) ? "Apple iPad" : /iphone/i.test(ua) ? "Apple iPhone" : code ? (brand && !code.startsWith(brand) ? `${brand} ${code}` : code) : "";
  const major = parseInt(hintVersion, 10);
  const ios = ua.match(/(?:iPhone|CPU) OS (\d+)/);
  const os_version = /iphone|ipad/i.test(ua) ? (ios ? `iOS ${ios[1]}` : "") : !Number.isFinite(major) || major <= 0 ? ""
    : /windows/i.test(ua) ? (major >= 13 ? "Windows 11" : "Windows 10") : /android/i.test(ua) ? `Android ${major}` : /mac os/i.test(ua) ? `macOS ${major}` : "";
  return { model, os_version };
}
