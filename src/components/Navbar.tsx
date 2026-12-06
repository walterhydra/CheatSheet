"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShieldCheck, Terminal, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isSubjectsActive = pathname === "/" || pathname.startsWith("/subjects");
  const isAdminActive = pathname.startsWith("/admin");

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E1DA] bg-[#F7F6F2]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-[#121316] transition-opacity hover:opacity-90"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#121316] text-white shadow-xs transition-colors group-hover:bg-[#1D4ED8]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-bold tracking-tight sm:text-lg">
            Cheatsheet
          </span>
          <span className="hidden rounded-md border border-[#E4E1DA] bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#5A5F69] sm:inline-block">
            walterhydra
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1.5 sm:flex" aria-label="Primary navigation">
          <Link
            href="/#subjects"
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              isSubjectsActive
                ? "bg-white text-[#121316] shadow-[0_1px_2px_rgba(18,19,22,0.06)] ring-1 ring-[#E4E1DA]"
                : "text-[#5A5F69] hover:bg-white/60 hover:text-[#121316]"
            }`}
          >
            Directory
          </Link>
          <Link
            href="/admin"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              isAdminActive
                ? "bg-[#121316] text-white shadow-xs"
                : "text-[#5A5F69] hover:bg-white/60 hover:text-[#121316]"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Admin</span>
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#E4E1DA] bg-white p-2 text-[#121316] transition-colors hover:bg-[#F1EFEA] sm:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-[#E4E1DA] bg-[#F7F6F2] px-4 py-3 sm:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1.5">
            <Link
              href="/#subjects"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isSubjectsActive
                  ? "bg-white text-[#121316] ring-1 ring-[#E4E1DA]"
                  : "text-[#5A5F69] hover:bg-white/70 hover:text-[#121316]"
              }`}
            >
              Directory
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isAdminActive
                  ? "bg-[#121316] text-white"
                  : "text-[#5A5F69] hover:bg-white/70 hover:text-[#121316]"
              }`}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Admin</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
