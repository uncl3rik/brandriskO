"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldIcon } from "@/components/Icons";

const navigation = [
  { href: "/", label: "Kontrollera plats" },
  { href: "/eldningsforbud", label: "Eldningsförbud" },
  { href: "/brandrisknivaer", label: "Brandrisknivåer" },
  { href: "/om", label: "Om tjänsten" },
];

export function SiteHeader() {
  const pathname = usePathname();
  return <>
    <header className="site-header"><div className="site-header-inner">
      <Link className="brand" href="/" aria-label="BrandRisk – startsida">
        <Image className="brand-logo" src="/brandrisk-logo-ljus.svg" alt="" width={1623} height={324} unoptimized preload />
      </Link>
      <span className="authority-note"><ShieldIcon size={16} />Myndighetsdata · uppdateras löpande</span>
    </div>
    </header>
    <nav className="site-nav" aria-label="Huvudnavigation">
      <div className="site-nav-inner">
        {navigation.map(({ href, label }) => {
          const exact = pathname === href;
          const active = exact || (href === "/" ? pathname.startsWith("/plats/") : pathname.startsWith(`${href}/`));
          return <Link key={href} href={href} className={active ? "nav-active" : undefined} aria-current={exact ? "page" : active ? "location" : undefined}>{label}</Link>;
        })}
      </div>
    </nav>
  </>;
}
