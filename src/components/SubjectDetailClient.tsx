"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp, Search, X } from "lucide-react";
import { CodeViewer } from "@/components/CodeViewer";
import { CopyCodeButton } from "@/components/CopyCodeButton";
import type { SubjectDetail } from "@/lib/data";

interface SubjectDetailClientProps {
  subject: SubjectDetail;
}

function formatPracticalTopic(number: number, title: string): string {
  const pattern = new RegExp(`^practical\\s*0*${number}\\s*[:\\-–—.]?\\s*`, "i");
  const stripped = title.replace(pattern, "").trim();
  return stripped || title;
}

export function SubjectDetailClient({ subject }: SubjectDetailClientProps) {
  const [query, setQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const orderedPracticals = useMemo(
    () => [...subject.practicals].sort((a, b) => a.number - b.number),
    [subject.practicals]
  );

  const filteredPracticals = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orderedPracticals;
    return orderedPracticals.filter((practical) => {
      const padded = String(practical.number).padStart(2, "0");
      const label = `practical ${practical.number}`;
      return (
        padded.includes(q) ||
        label.includes(q) ||
        practical.title.toLowerCase().includes(q) ||
        practical.language.toLowerCase().includes(q)
      );
    });
  }, [orderedPracticals, query]);

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] transition-colors hover:text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Subjects</span>
        </Link>
      </div>

      <section className="mt-5 rounded-[12px] border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F5F6F8] px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-[#111827]">
                {subject.shortCode}
              </span>
              <span className="text-xs font-medium text-[#64748B]">
                {subject.practicalCount}{" "}
                {subject.practicalCount === 1 ? "Practical" : "Practicals"}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
              {subject.name}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#64748B]">
              {subject.description}
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search practicals or topics..."
              aria-label="Search practicals or topics"
              className="w-full rounded-[12px] border border-[#E2E8F0] bg-[#F5F6F8] py-2.5 pr-9 pl-10 text-sm text-[#111827] placeholder-[#64748B] transition-colors focus:border-[#2855EB] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#64748B] hover:text-[#111827]"
                aria-label="Clear practical search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="mt-6">
        {orderedPracticals.length === 0 ? (
          <div className="rounded-[12px] border border-[#E2E8F0] bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#111827]">
              No practicals added for {subject.shortCode} yet.
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              Check back soon or add practicals from the Admin panel.
            </p>
          </div>
        ) : filteredPracticals.length === 0 ? (
          <div className="rounded-[12px] border border-[#E2E8F0] bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#111827]">
              No practicals matched &ldquo;{query.trim()}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              Search by practical number, topic keyword, or programming language.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 inline-flex items-center rounded-[10px] border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#111827] hover:bg-[#F5F6F8]"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
            <div className="divide-y divide-[#E2E8F0]">
              {filteredPracticals.map((practical) => {
                const isExpanded = Boolean(expandedIds[practical.id]);
                const paddedNumber = String(practical.number).padStart(2, "0");
                const topic = formatPracticalTopic(practical.number, practical.title);

                return (
                  <div key={practical.id} className="p-5 sm:px-6 sm:py-5">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex min-w-0 items-start gap-4">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F5F6F8] font-mono text-sm font-semibold text-[#111827]">
                          {paddedNumber}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base font-semibold text-[#111827]">
                              Practical {practical.number}
                            </h2>
                            <span className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F5F6F8] px-2 py-0.5 text-xs font-medium text-[#64748B]">
                              {practical.language}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-[#64748B]">{topic}</p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2.5 pl-14 md:pl-0">
                        <button
                          type="button"
                          onClick={() => toggleExpand(practical.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#111827] transition-colors hover:bg-[#F8FAFC]"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Hide Code</span>
                            </>
                          ) : (
                            <>
                              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Show Code</span>
                            </>
                          )}
                        </button>

                        <CopyCodeButton code={practical.code} variant="primary" />
                      </div>
                    </div>

                    {isExpanded && (
                      <CodeViewer code={practical.code} language={practical.language} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
