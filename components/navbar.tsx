"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navItems, secondaryNav, site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const allItems = [...navItems, ...secondaryNav];

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--line)] bg-[color:var(--nav)]/90 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:gap-4 sm:px-5 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3" onClick={() => setOpen(false)}>
          <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-cyan-300/25 bg-black/40 shadow-[0_0_32px_rgba(var(--accent-glow),0.18)] sm:size-24">
            <Image src="/icon.png" alt="Cynexsys logo" fill sizes="(min-width: 640px) 96px, 80px" priority className="object-contain" />
          </div>
          <div className="min-w-0">
            <div className="whitespace-nowrap text-sm font-black leading-tight tracking-[0.12em] sm:text-xl xl:text-lg 2xl:text-2xl">{site.name.toUpperCase()}</div>
            <div className="hidden text-[10px] uppercase tracking-[0.16em] text-[color:var(--muted)] lg:block xl:max-w-36 2xl:max-w-none">{site.tagline}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 2xl:gap-5 text-sm text-[color:var(--muted)] xl:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={active ? "text-cyan-300" : "transition-colors hover:text-cyan-300"}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <Link href="/contact" className="hidden rounded-2xl border border-cyan-300/25 bg-cyan-300/10 px-5 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/15 min-[1440px]:inline-flex">
            Start a project
          </Link>
          <button
            type="button"
            className="inline-flex rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-2.5 xl:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[color:var(--line)] bg-[color:var(--nav)]/95 xl:hidden">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 py-5 md:px-6">
            <div className="lg:hidden">
              <ThemeToggle />
            </div>
            <div className="grid gap-2">
              {allItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-3 py-2 ${active ? "bg-cyan-300/10 text-cyan-300" : "text-[color:var(--muted)] hover:bg-white/5 hover:text-cyan-300"}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
