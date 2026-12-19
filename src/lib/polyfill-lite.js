// جایگزین سبک برای polyfill-module داخلی Next.js.
// مرورگرهای هدف (Chrome/Edge/Firefox ۱۱۱+، Safari ۱۶٫۴+) همه‌ی قابلیت‌های قدیمی (at, flat, flatMap, fromEntries, hasOwn, trimStart …) را دارند؛
// فقط URL.canParse در Safari 16.4–16.x و Chrome 111–119 نیست و کد Next از آن استفاده می‌کند.
if (typeof URL !== "undefined" && !("canParse" in URL)) {
  URL.canParse = function (url, base) {
    try {
      new URL(url, base);
      return true;
    } catch {
      return false;
    }
  };
}
