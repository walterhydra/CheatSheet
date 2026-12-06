import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E4E1DA] bg-white/70">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-[#5A5F69] sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#121316] text-white">
            <Terminal className="h-3 w-3" aria-hidden="true" />
          </span>
          <p>© 2026 Cheatsheet by walterhydra. All rights reserved.</p>
        </div>
        <p className="font-mono text-[11px] tracking-wide text-[#5A5F69]">
          Designed &amp; Developed by <span className="font-semibold text-[#121316]">walterhydra</span>
        </p>
      </div>
    </footer>
  );
}
