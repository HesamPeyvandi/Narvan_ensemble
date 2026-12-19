import Link from "next/link";
import { PerformanceList } from "@/components/Cards";
import { getPerformances } from "@/lib/data";

export const metadata = { title: "اجراها", description: "آرشیو اجراهای گروه موسیقی سنتی نارون؛ ویدیوها و عکس‌های کنسرت‌ها و برنامه‌های زنده." };
const year = (d: string) => new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date(d));

export default async function Page({ searchParams }: { searchParams: Promise<{ year?: string; cat?: string }> }) {
  const q = await searchParams;
  const all = await getPerformances();
  const list = all.filter((p) => (!q.year || year(p.performed_on) === q.year) && (!q.cat || p.performance_categories?.name === q.cat));
  const filters = [
    ["year", [...new Set(all.map((p) => year(p.performed_on)))]],
    ["cat", [...new Set(all.flatMap((p) => p.performance_categories?.name ?? []))]],
  ] as const;
  return (
    <section className="wrap page">
      <h1>آرشیو اجراها</h1>
      <nav className="filters" aria-label="فیلتر اجراها">
        <Link href="/performances">همه</Link>
        {filters.flatMap(([k, values]) => values.map((v) => (
          <Link key={k + v} href={{ query: { ...q, [k]: v } }} aria-current={q[k] === v ? "true" : undefined}>{v}</Link>
        )))}
      </nav>
      <PerformanceList items={list} />
    </section>
  );
}
