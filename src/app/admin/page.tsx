import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { getAdminSession } from "@/lib/auth";
import { getAdminDashboardData } from "@/lib/data";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

async function AdminDashboardLoader() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const data = await getAdminDashboardData();
  return (
    <AdminDashboardClient
      username={session.sub}
      initialSubjects={data.subjects}
      initialPracticals={data.practicals}
    />
  );
}

function AdminDashboardSkeleton() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="h-24 rounded-[12px] border border-[#E2E8F0] bg-white" />
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-24 rounded-[12px] border border-[#E2E8F0] bg-white" />
        <div className="h-24 rounded-[12px] border border-[#E2E8F0] bg-white" />
      </div>
      <div className="mt-6 h-80 rounded-[12px] border border-[#E2E8F0] bg-white" />
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminDashboardSkeleton />}>
      <AdminDashboardLoader />
    </Suspense>
  );
}
