import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-2xl border border-[#E4E1DA] bg-white p-8 text-center shadow-[0_1px_3px_rgba(18,19,22,0.04)]">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
          404 — Not Found
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold text-[#121316]">Page not found</h1>
        <p className="mt-2 text-sm text-[#5A5F69]">
          The subject or page you are looking for does not exist or may have been removed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-1.5 rounded-lg bg-[#121316] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Directory</span>
        </Link>
      </div>
    </div>
  );
}
