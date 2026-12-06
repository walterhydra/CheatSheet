import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-[12px] border border-[#E2E8F0] bg-white p-8 text-center shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#2855EB] uppercase">
          404 — Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#111827]">Page not found</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          The subject or page you are looking for does not exist or may have been removed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-1.5 rounded-[10px] bg-[#2855EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Subjects</span>
        </Link>
      </div>
    </div>
  );
}
