import Link from "next/link";
import { PerformanceList } from "@/components/Cards";
import { PageTitle } from "@/components/PageTitle";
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
  const filtered = Boolean(q.year || q.cat);
  return (
    <section className="wrap page">
      <PageTitle>آرشیو اجراها</PageTitle>
      {(filters[0][1].length > 1 || filters[1][1].length > 0) && (
        <nav className="filters" aria-label="فیلتر اجراها">
          <Link href="/performances" aria-current={filtered ? undefined : "true"}>همه</Link>
          {filters.map(([k, values], gi) => values.length === 0 ? null : [
            <span key={`sep${gi}`} className="fsep" aria-hidden="true" />,
            ...values.map((v) => <Link key={k + v} href={{ query: { ...q, [k]: v } }} aria-current={q[k] === v ? "true" : undefined}>{v}</Link>),
          ])}
        </nav>
      )}
      <PerformanceList items={list} featuredFirst={!filtered} headingLevel={2} />
    </section>
  );
}
