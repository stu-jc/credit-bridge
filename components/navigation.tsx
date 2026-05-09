"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardCheck, GraduationCap, Landmark } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export function Navigation() {
  const pathname = usePathname();
  const packs = useQuery(api.approvalPacks.list, {});
  const heroPack = packs?.[0];

  if (pathname === "/") return null;

  const navItems = [
    { href: "/student", label: "Student", icon: GraduationCap, match: "/student" },
    { href: "/institution", label: "Institution", icon: Landmark, match: "/institution" },
    {
      href: heroPack ? `/approval-pack/${heroPack._id}` : "/student",
      label: "Approval Pack",
      icon: ClipboardCheck,
      match: "/approval-pack"
    }
  ];

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="CreditBridge home">
        <span className="brand-mark">CB</span>
        <span>CreditBridge</span>
      </Link>
      <nav className="top-nav" aria-label="Primary navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.match || pathname.startsWith(`${item.match}/`);
          return (
            <Link
              href={item.href}
              key={item.label}
              className={isActive ? "is-active" : undefined}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon aria-hidden="true" size={16} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
