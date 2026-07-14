"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/about", label: "About" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-4">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`
            hover:text-orange
            active:text-green
            transition
            duration-300
            ${pathname === href && "text-orange pointer-events-none cursor-default"}
          `}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
