import { Suspense } from "react";
import { SubjectsDirectoryClient } from "@/components/SubjectsDirectoryClient";
import { getSubjectsWithCounts } from "@/lib/data";

async function SubjectsDirectoryLoader() {
  const subjects = await getSubjectsWithCounts();
  return <SubjectsDirectoryClient subjects={subjects} />;
}

function SubjectsDirectorySkeleton() {
  return (
    <section className="mt-10" aria-label="Loading subjects">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="h-7 w-44 rounded bg-[#E2E8F0]" />
          <div className="mt-2 h-4 w-80 rounded bg-[#E2E8F0]" />
        </div>
        <div className="h-10 w-full rounded-[12px] bg-[#E2E8F0] sm:w-72" />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="h-56 rounded-[12px] border border-[#E2E8F0] bg-white p-6"
          >
            <div className="flex justify-between">
              <div className="h-6 w-14 rounded bg-[#E2E8F0]" />
              <div className="h-5 w-20 rounded bg-[#E2E8F0]" />
            </div>
            <div className="mt-4 h-6 w-3/4 rounded bg-[#E2E8F0]" />
            <div className="mt-3 h-4 w-full rounded bg-[#E2E8F0]" />
            <div className="mt-2 h-4 w-5/6 rounded bg-[#E2E8F0]" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <section className="rounded-[12px] border border-[#E2E8F0] bg-white px-6 py-8 shadow-[0_1px_2px_rgba(17,24,39,0.04)] sm:px-8 sm:py-10">
        <h1 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
          Cheatsheet by walterhydra
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#64748B] sm:text-base">
          Open any subject below, browse Practical 1 to Practical 10, view cleanly formatted Python
          code, and copy it in one tap.
        </p>
      </section>

      <Suspense fallback={<SubjectsDirectorySkeleton />}>
        <SubjectsDirectoryLoader />
      </Suspense>
    </div>
  );
}
