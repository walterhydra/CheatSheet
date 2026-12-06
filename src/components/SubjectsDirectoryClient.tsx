"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Code2, Search, X } from "lucide-react";
import type { SubjectSummary } from "@/lib/data";

interface SubjectsDirectoryClientProps {
  subjects: SubjectSummary[];
}

export function SubjectsDirectoryClient({ subjects }: SubjectsDirectoryClientProps) {
  const [query, setQuery] = useState("");

  const totalPracticals = useMemo(
    () => subjects.reduce((sum, subject) => sum + subject.practicalCount, 0),
    [subjects]
  );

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
    <div className="space-y-10">
      {/* Asymmetric Editorial Masthead */}
      <section className="bg-arch-grid relative overflow-hidden rounded-2xl border border-[#E4E1DA] bg-white p-6 shadow-[0_1px_3px_rgba(18,19,22,0.04)] sm:p-9 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E1DA] bg-[#F7F6F2] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#5A5F69] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" aria-hidden="true" />
              <span>Academic Lab Archive</span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#121316] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Cheatsheet by walterhydra
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#5A5F69] sm:text-base">
              Clean, runnable practical implementations organized by subject. Open a course,
              inspect line-numbered code, and copy complete scripts in one tap.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2 text-xs font-medium text-[#121316]">
                <BookOpen className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                <span className="font-mono font-semibold">
                  {String(subjects.length).padStart(2, "0")}
                </span>
                <span className="text-[#5A5F69]">
                  {subjects.length === 1 ? "Subject" : "Subjects"}
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E4E1DA] bg-[#F7F6F2] px-3.5 py-2 text-xs font-medium text-[#121316]">
                <Code2 className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                <span className="font-mono font-semibold">
                  {String(totalPracticals).padStart(2, "0")}
                </span>
                <span className="text-[#5A5F69]">
                  {totalPracticals === 1 ? "Practical" : "Practicals"}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Jump Index Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#262C36] bg-[#0E1117] p-4 text-[#E6EDF3] shadow-[0_12px_30px_rgba(18,19,22,0.14)]">
              <div className="flex items-center justify-between border-b border-[#21262D] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium tracking-wide text-[#8B949E] uppercase">
                    Quick Jump Index
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#6E7681]">public/readonly</span>
              </div>

              {subjects.length === 0 ? (
                <p className="py-5 text-center font-mono text-xs text-[#8B949E]">
                  No subjects indexed yet.
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {subjects.map((subject, idx) => (
                    <Link
                      key={subject.id}
                      href={`/subjects/${encodeURIComponent(subject.shortCode)}`}
                      prefetch={true}
                      className="group flex items-center justify-between rounded-lg border border-[#21262D] bg-[#161B22]/70 px-3.5 py-2.5 transition-all hover:border-[#1D4ED8] hover:bg-[#161B22]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="font-mono text-[11px] text-[#6E7681]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="rounded bg-[#21262D] px-2 py-0.5 font-mono text-xs font-semibold text-[#79C0FF]">
                          {subject.shortCode}
                        </span>
                        <span className="truncate text-xs font-medium text-[#E6EDF3]">
                          {subject.name}
                        </span>
                      </div>
                      <div className="ml-3 flex shrink-0 items-center gap-2">
                        <span className="font-mono text-[11px] text-[#8B949E]">
                          {subject.practicalCount}
                        </span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-[#8B949E] transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Directory */}
      <section id="subjects">
        <div className="flex flex-col gap-4 border-b border-[#E4E1DA] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#121316] sm:text-2xl">
              Subjects Directory
            </h2>
            <p className="mt-1 text-sm text-[#5A5F69]">
              Select a subject to inspect ordered practicals and copy complete code.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A909B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter subjects (CNS, DSML...)"
              aria-label="Filter subjects"
              className="w-full rounded-xl border border-[#E4E1DA] bg-white py-2.5 pr-9 pl-10 text-sm text-[#121316] placeholder-[#8A909B] shadow-[0_1px_2px_rgba(18,19,22,0.03)] transition-all focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-1 text-[#8A909B] hover:text-[#121316]"
                aria-label="Clear subject filter"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {subjects.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#E4E1DA] bg-white px-6 py-14 text-center">
            <p className="text-sm font-semibold text-[#121316]">No subjects available yet.</p>
            <p className="mt-1 text-sm text-[#5A5F69]">
              Subjects added by the administrator will appear here automatically.
            </p>
          </div>
        ) : filteredSubjects.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#E4E1DA] bg-white px-6 py-14 text-center">
            <p className="text-sm font-semibold text-[#121316]">
              No subjects matched &ldquo;{query.trim()}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#5A5F69]">
              Try searching by subject short code or keyword like CNS or DSML.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 inline-flex cursor-pointer items-center rounded-lg border border-[#E4E1DA] bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-[#121316] transition-colors hover:bg-[#F1EFEA]"
            >
              Clear filter
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredSubjects.map((subject, idx) => (
              <article
                key={subject.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E4E1DA] bg-white p-6 shadow-[0_1px_3px_rgba(18,19,22,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#1D4ED8]/45 hover:shadow-[0_12px_28px_rgba(18,19,22,0.07)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-medium text-[#8A909B]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="inline-flex items-center rounded-md border border-[#C7D2FE] bg-[#EEF2FF] px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-[#1D4ED8]">
                        {subject.shortCode}
                      </span>
                    </div>
                    <span className="inline-flex items-center rounded-full border border-[#E4E1DA] bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-xs font-medium text-[#5A5F69]">
                      {subject.practicalCount}{" "}
                      {subject.practicalCount === 1 ? "Practical" : "Practicals"}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-[#121316] transition-colors group-hover:text-[#1D4ED8]">
                    {subject.name}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5A5F69]">
                    {subject.description}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#E4E1DA] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5F69]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" aria-hidden="true" />
                    <span>Open access</span>
                  </span>
                  <Link
                    href={`/subjects/${encodeURIComponent(subject.shortCode)}`}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#121316] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <span>Open Practicals</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
