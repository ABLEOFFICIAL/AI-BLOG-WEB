"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Mybtn from "@/components/Mybtn";

export default function Navlinks() {
  const pathname = usePathname();

  const links = [
    { label: "Home", href: "/" },
    { label: "News", href: "/news" },
    { label: "Podcasts", href: "/podcasts" },
    { label: "Resources", href: "/resources" },
  ];

  return (
    <nav className="flex gap-6">
      {links.map(({ label, href }) => {
        const isActive = pathname === href;
        const className = isActive
          ? "text-[var(--white)] bg-[var(--dark-08)] rounded-[6px] border border-[var(--dark-20)] px-[18px] py-[10px]"
          : "text-[var(--gray-50)] px-[18px] py-[10px]";

        return (
          <Mybtn key={href} href={href} className={className}>
            {label}
          </Mybtn>
        );
      })}
    </nav>
  );
}
