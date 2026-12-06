"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp, ChevronsUpDown, Search, X } from "lucide-react";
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

  const allExpanded =
    filteredPracticals.length > 0 &&
    filteredPracticals.every((practical) => Boolean(expandedIds[practical.id]));

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  function toggleExpandAll() {
    if (allExpanded) {
      setExpandedIds((prev) => {
        const next = { ...prev };
        for (const p of filteredPracticals) {
          delete next[p.id];
        }
        return next;
      });
      return;
    }

    setExpandedIds((prev) => {
      const next = { ...prev };
      for (const p of filteredPracticals) {
        next[p.id] = true;
      }
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2 py-1 text-xs font-semibold text-[#5A5F69] transition-colors hover:border-[#E4E1DA] hover:bg-white hover:text-[#121316]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Directory</span>
        </Link>
      </div>

      {/* Subject Masthead */}
      <section className="bg-arch-grid mt-4 rounded-2xl border border-[#E4E1DA] bg-white p-6 shadow-[0_1px_3px_rgba(18,19,22,0.04)] sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-md border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-[#1D4ED8]">
                {subject.shortCode}
              </span>
              <span className="inline-flex items-center rounded-full border border-[#E4E1DA] bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-xs font-medium text-[#5A5F69]">
                {subject.practicalCount}{" "}
                {subject.practicalCount === 1 ? "Practical" : "Practicals"}
              </span>
            </div>

            <h1 className="font-display mt-3.5 text-2xl font-bold tracking-tight text-[#121316] sm:text-3xl">
              {subject.name}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5A5F69]">
              {subject.description}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center lg:w-auto">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A909B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search practicals or topics..."
                aria-label="Search practicals or topics"
                className="w-full rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] py-2.5 pr-9 pl-10 text-sm text-[#121316] placeholder-[#8A909B] transition-all focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-1 text-[#8A909B] hover:text-[#121316]"
                  aria-label="Clear practical search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {filteredPracticals.length > 0 && (
              <button
                type="button"
                onClick={toggleExpandAll}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#E4E1DA] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#121316] transition-colors hover:border-[#CFCAC0] hover:bg-[#F7F6F2]"
              >
                <ChevronsUpDown className="h-3.5 w-3.5 text-[#5A5F69]" aria-hidden="true" />
                <span>{allExpanded ? "Collapse All" : "Expand All"}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Practicals List */}
      <section className="mt-6">
        {orderedPracticals.length === 0 ? (
          <div className="rounded-2xl border border-[#E4E1DA] bg-white px-6 py-14 text-center">
            <p className="text-sm font-semibold text-[#121316]">
              No practicals added for {subject.shortCode} yet.
            </p>
            <p className="mt-1 text-sm text-[#5A5F69]">
              Check back soon or add practicals from the Admin panel.
            </p>
          </div>
        ) : filteredPracticals.length === 0 ? (
          <div className="rounded-2xl border border-[#E4E1DA] bg-white px-6 py-14 text-center">
            <p className="text-sm font-semibold text-[#121316]">
              No practicals matched &ldquo;{query.trim()}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#5A5F69]">
              Search by practical number, topic keyword, or programming language.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 inline-flex cursor-pointer items-center rounded-lg border border-[#E4E1DA] bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-[#121316] hover:bg-[#F1EFEA]"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPracticals.map((practical) => {
              const isExpanded = Boolean(expandedIds[practical.id]);
              const paddedNumber = String(practical.number).padStart(2, "0");
              const topic = formatPracticalTopic(practical.number, practical.title);

              return (
                <article
                  key={practical.id}
                  className={`rounded-2xl border bg-white p-5 transition-all sm:px-6 sm:py-5 ${
                    isExpanded
                      ? "border-[#1D4ED8]/45 shadow-[0_6px_20px_rgba(18,19,22,0.06)]"
                      : "border-[#E4E1DA] shadow-[0_1px_2px_rgba(18,19,22,0.03)] hover:border-[#CFCAC0]"
                  }`}
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex min-w-0 items-start gap-4">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-sm font-bold transition-colors ${
                          isExpanded
                            ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                            : "border-[#E4E1DA] bg-[#F7F6F2] text-[#121316]"
                        }`}
                      >
                        {paddedNumber}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-base font-bold text-[#121316]">
                            Practical {practical.number}
                          </h2>
                          <span className="inline-flex items-center rounded-md border border-[#E4E1DA] bg-[#F7F6F2] px-2 py-0.5 font-mono text-[11px] font-medium text-[#5A5F69]">
                            {practical.language}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[#5A5F69]">{topic}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2.5 pl-15 md:pl-0">
                      <button
                        type="button"
                        onClick={() => toggleExpand(practical.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E4E1DA] bg-white px-3.5 py-2 text-xs font-semibold text-[#121316] transition-colors hover:border-[#CFCAC0] hover:bg-[#F7F6F2]"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Hide Code</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View Code</span>
                          </>
                        )}
                      </button>

                      <CopyCodeButton code={practical.code} variant="primary" />
                    </div>
                  </div>

                  {isExpanded && (
                    <CodeViewer code={practical.code} language={practical.language} />
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
