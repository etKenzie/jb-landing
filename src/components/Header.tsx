"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-white/80 bg-frost/90 px-3 py-2 shadow-lg shadow-navy/5 backdrop-blur">
        <Link href="/" className="flex items-center gap-2 pl-1" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-full bg-navy text-xs font-semibold tracking-wide text-white">
            {site.shortName}
          </span>
          <span className="font-display text-lg font-semibold text-navy">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition-colors",
                isActive(item.href)
                  ? "bg-ice font-medium text-navy"
                  : "text-navy/80 hover:bg-ice"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-full bg-navy px-4 py-2 text-sm text-white transition-colors hover:bg-glacier md:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-navy md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-frost p-3 shadow-lg md:hidden">
          <div className="flex flex-col">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm text-navy hover:bg-ice"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-1 rounded-2xl bg-navy px-4 py-3 text-center text-sm text-white"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
