"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function Header({ logo }: { logo: string }) {
  const path = usePathname();
  return (
    <header className="wrap header">
      <Link href="/" className="brand">
        <Image src={logo} alt="" width={48} height={105} quality={90} priority />
        گروه موسیقی نارون
      </Link>
      <nav className="nav" aria-label="منوی اصلی">
        {site.nav.map((i) => (
          <Link key={i.href} href={i.href} aria-current={path === i.href ? "page" : undefined}>{i.label}</Link>
        ))}
      </nav>
    </header>
  );
}
