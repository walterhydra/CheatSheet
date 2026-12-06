"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isSubjectsActive = pathname === "/" || pathname.startsWith("/subjects");
  const isAdminActive = pathname.startsWith("/admin");

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-[#111827] hover:text-[#2855EB] transition-colors"
        >
          Cheatsheet
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 sm:flex" aria-label="Primary navigation">
          <Link
            href="/#subjects"
            className={`text-sm font-medium transition-colors ${
              isSubjectsActive
                ? "text-[#2855EB]"
                : "text-[#64748B] hover:text-[#111827]"
            }`}
          >
            Subjects
          </Link>
          <span className="h-4 w-px bg-[#E2E8F0]" aria-hidden="true" />
          <Link
            href="/admin"
            className={`text-sm font-medium transition-colors ${
              isAdminActive
                ? "text-[#2855EB]"
                : "text-[#64748B] hover:text-[#111827]"
            }`}
          >
            Admin
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] p-2 text-[#111827] hover:bg-[#F5F6F8] sm:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-[#E2E8F0] bg-white px-4 py-3 sm:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            <Link
              href="/#subjects"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${
                isSubjectsActive
                  ? "bg-[#EFF4FF] text-[#2855EB]"
                  : "text-[#64748B] hover:bg-[#F5F6F8] hover:text-[#111827]"
              }`}
            >
              Subjects
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${
                isAdminActive
                  ? "bg-[#EFF4FF] text-[#2855EB]"
                  : "text-[#64748B] hover:bg-[#F5F6F8] hover:text-[#111827]"
              }`}
            >
              Admin
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
