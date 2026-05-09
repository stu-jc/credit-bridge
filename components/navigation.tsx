"use client";

import Link from "next/link";
import { ClipboardCheck, GraduationCap, Landmark } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export function Navigation() {
  const packs = useQuery(api.approvalPacks.list, {});
  const heroPack = packs?.[0];

  const navItems = [
    { href: "/student", label: "Student", icon: GraduationCap },
    { href: "/institution", label: "Institution", icon: Landmark },
    {
      href: heroPack ? `/approval-pack/${heroPack._id}` : "/student",
      label: "Approval Pack",
      icon: ClipboardCheck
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
          return (
            <Link href={item.href} key={item.label}>
              <Icon aria-hidden="true" size={16} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
