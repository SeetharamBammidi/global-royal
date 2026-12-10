"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/Logo";
import { info } from "@/data/info";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const linkClass = (href: string) =>
    `font-medium hover:text-blue-600 ${pathname === href ? "text-blue-600" : "text-slate-700"}`;

  return (
    <header className="sticky top-0 z-50 bg-white/90 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* LEFT: logo */}
        <Logo variant="dark" />

        {/* RIGHT: menu + button together */}
        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-8">
            {info.nav.map((n) => (
              <Link key={n.href} href={n.href} className={linkClass(n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>
          {/* <a
            href={`tel:${info.phone}`}
            className="rounded-full bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700"
          >
            Get A Quote
          </a> */}
        </div>

        {/* Mobile menu button */}
        <button aria-label="Menu" className="text-2xl md:hidden" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col gap-4 border-t px-4 py-4 md:hidden">
          {info.nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={linkClass(n.href)}>
              {n.label}
            </Link>
          ))}
          {/* <a href={`tel:${info.phone}`} className="font-semibold text-blue-600">
            Get A Quote
          </a> */}
        </nav>
      )}
    </header>
  );
}