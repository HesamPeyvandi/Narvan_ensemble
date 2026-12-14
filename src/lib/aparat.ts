// از کد iframe، کد script یا لینک صفحه‌ی ویدیو فقط شناسه را برمی‌دارد؛ HTML خام هرگز در سایت تزریق نمی‌شود.
export function aparatHash(input: string) {
  return input.match(/aparat\.com\/(?:video\/video\/embed\/videohash|v|embed)\/([A-Za-z0-9]+)/)?.[1] ?? null;
}
