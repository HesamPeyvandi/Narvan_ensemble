"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/lib/admin/actions";
import { Icon } from "./Icon";

export function Sidebar({ items }: { items: { key: string; label: string }[] }) {
  const path = usePathname();
  return (
    <nav className="side" aria-label="منوی مدیریت">
      <span className="logo">نارون</span>
      {[{ key: "", label: "پیشخوان" }, { key: "analytics", label: "آمار" }, ...items].map((i) => {
        const href = i.key ? `/admin/${i.key}` : "/admin";
        const active = i.key ? path === href || path.startsWith(`${href}/`) : path === href;
        return <Link key={href} href={href} aria-current={active ? "page" : undefined}><Icon name={i.key || "dashboard"} />{i.label}</Link>;
      })}
      <a className="end" href="/" target="_blank"><Icon name="site" />دیدن سایت</a>
      <form action={logout}><button><Icon name="logout" />خروج</button></form>
    </nav>
  );
}
