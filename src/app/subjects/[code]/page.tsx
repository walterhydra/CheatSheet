import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SubjectDetailClient } from "@/components/SubjectDetailClient";
import { getSubjectByShortCode } from "@/lib/data";

interface SubjectPageProps {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: SubjectPageProps): Promise<Metadata> {
  const { code } = await params;
  try {
    const subject = await getSubjectByShortCode(code);
    if (!subject) {
      return {
        title: "Subject Not Found",
      };
    }
    return {
      title: `${subject.shortCode} — ${subject.name}`,
      description: subject.description,
    };
  } catch {
    return {
      title: `${decodeURIComponent(code).toUpperCase()} Practicals`,
    };
  }
}

async function SubjectDetailLoader({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const subject = await getSubjectByShortCode(code);
  if (!subject) {
    notFound();
  }
  return <SubjectDetailClient subject={subject} />;
}

function SubjectDetailSkeleton() {
  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="h-6 w-36 rounded-lg bg-[#E4E1DA]" />
      <div className="mt-4 h-40 rounded-2xl border border-[#E4E1DA] bg-white p-8" />
      <div className="mt-6 space-y-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-24 rounded-2xl border border-[#E4E1DA] bg-white p-6" />
        ))}
      </div>
    </div>
  );
}

export default function SubjectPage({ params }: SubjectPageProps) {
  return (
    <Suspense fallback={<SubjectDetailSkeleton />}>
      <SubjectDetailLoader params={params} />
    </Suspense>
  );
}
