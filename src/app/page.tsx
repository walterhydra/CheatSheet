import { Suspense } from "react";
import { SubjectsDirectoryClient } from "@/components/SubjectsDirectoryClient";
import { getSubjectsWithCounts } from "@/lib/data";

async function SubjectsDirectoryLoader() {
  const subjects = await getSubjectsWithCounts();
  return <SubjectsDirectoryClient subjects={subjects} />;
}

function SubjectsDirectorySkeleton() {
  return (
    <div className="space-y-10" aria-label="Loading subjects">
      <div className="rounded-2xl border border-[#E4E1DA] bg-white p-6 sm:p-9 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-6 w-40 rounded-full bg-[#E4E1DA]" />
            <div className="h-10 w-3/4 rounded-lg bg-[#E4E1DA]" />
            <div className="h-5 w-full max-w-lg rounded bg-[#E4E1DA]" />
            <div className="flex gap-3 pt-2">
              <div className="h-9 w-28 rounded-xl bg-[#E4E1DA]" />
              <div className="h-9 w-28 rounded-xl bg-[#E4E1DA]" />
            </div>
          </div>
          <div className="h-44 rounded-xl bg-[#161B22]/15 lg:col-span-5" />
        </div>
      </div>

      <div>
        <div className="flex flex-col gap-4 border-b border-[#E4E1DA] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="h-7 w-48 rounded bg-[#E4E1DA]" />
            <div className="mt-2 h-4 w-72 rounded bg-[#E4E1DA]" />
          </div>
          <div className="h-10 w-full rounded-xl bg-[#E4E1DA] sm:w-72" />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-60 rounded-2xl border border-[#E4E1DA] bg-white p-6 sm:p-7"
            >
              <div className="flex justify-between">
                <div className="h-6 w-20 rounded bg-[#E4E1DA]" />
                <div className="h-6 w-24 rounded-full bg-[#E4E1DA]" />
              </div>
              <div className="mt-5 h-7 w-3/4 rounded bg-[#E4E1DA]" />
              <div className="mt-3 h-4 w-full rounded bg-[#E4E1DA]" />
              <div className="mt-2 h-4 w-5/6 rounded bg-[#E4E1DA]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <Suspense fallback={<SubjectsDirectorySkeleton />}>
        <SubjectsDirectoryLoader />
      </Suspense>
    </div>
  );
}
