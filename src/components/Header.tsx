"use client";
import { Spaced } from "@/components/Spaced";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function Header({ logo }: { logo: string }) {
  const path = usePathname();
  return (
    <header className="wrap header">
      <Link href="/" className="brand">
        <img src={logo} alt="" />
        <Spaced text="گروه موسیقی نارون" />
      </Link>
      <nav className="nav" aria-label="منوی اصلی">
        {site.nav.map((i) => (
          <Link key={i.href} href={i.href} aria-current={path === i.href ? "page" : undefined}>{i.label}</Link>
        ))}
      </nav>
    </header>
  );
}
