"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import type { SubjectSummary } from "@/lib/data";

interface SubjectsDirectoryClientProps {
  subjects: SubjectSummary[];
}

export function SubjectsDirectoryClient({ subjects }: SubjectsDirectoryClientProps) {
  const [query, setQuery] = useState("");

  const filteredSubjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return subjects;
    return subjects.filter(
      (subject) =>
        subject.shortCode.toLowerCase().includes(q) ||
        subject.name.toLowerCase().includes(q) ||
        subject.description.toLowerCase().includes(q)
    );
  }, [subjects, query]);

  return (
    <section id="subjects" className="mt-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[#111827]">
            Subjects Directory
          </h2>
          <p className="mt-1 text-sm text-[#64748B]">
            Select a subject card and click Enter to view practicals and copy formatted code.
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter subjects (CI, FOA, ML...)"
            aria-label="Filter subjects"
            className="w-full rounded-[12px] border border-[#E2E8F0] bg-white py-2.5 pr-9 pl-10 text-sm text-[#111827] placeholder-[#64748B] transition-colors focus:border-[#2855EB] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#64748B] hover:text-[#111827]"
              aria-label="Clear subject filter"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {subjects.length === 0 ? (
        <div className="mt-6 rounded-[12px] border border-[#E2E8F0] bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#111827]">No subjects available yet.</p>
          <p className="mt-1 text-sm text-[#64748B]">
            Subjects added by the administrator will appear here automatically.
          </p>
        </div>
      ) : filteredSubjects.length === 0 ? (
        <div className="mt-6 rounded-[12px] border border-[#E2E8F0] bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#111827]">
            No subjects matched &ldquo;{query.trim()}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[#64748B]">
            Try searching by subject short code or keyword like CI, FOA, or ML.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 inline-flex items-center rounded-[10px] border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#111827] hover:bg-[#F5F6F8]"
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredSubjects.map((subject) => (
            <article
              key={subject.id}
              className="flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04)] transition-colors hover:border-[#CBD5E1]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F5F6F8] px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-[#111827]">
                    {subject.shortCode}
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">
                    {subject.practicalCount}{" "}
                    {subject.practicalCount === 1 ? "Practical" : "Practicals"}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug text-[#111827]">
                  {subject.name}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#64748B]">
                  {subject.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                <span className="text-xs font-medium text-[#64748B]">Public access</span>
                <Link
                  href={`/subjects/${encodeURIComponent(subject.shortCode)}`}
                  prefetch={true}
                  className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#2855EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Enter</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
