export const faNumber = (n: number) => new Intl.NumberFormat("fa-IR", { useGrouping: false }).format(n);
export const faDate = (d: Date) =>
  new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeZone: "Asia/Tehran" }).format(d);
