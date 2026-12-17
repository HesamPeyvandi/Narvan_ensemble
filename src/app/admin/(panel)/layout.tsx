import { Sidebar } from "@/components/admin/Sidebar";
import { requireAdmin } from "@/lib/admin/auth";
import { entities } from "@/lib/admin/config";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "پنل مدیریت", robots: { index: false } };

export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="shell">
      <Sidebar items={Object.entries(entities).map(([key, e]) => ({ key, label: e.label }))} />
      <main className="content">{children}</main>
    </div>
  );
}
