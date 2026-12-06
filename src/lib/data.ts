import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export interface SubjectSummary {
  id: string;
  shortCode: string;
  name: string;
  description: string;
  practicalCount: number;
  updatedAt: string;
}

export interface PracticalItem {
  id: string;
  subjectId: string;
  number: number;
  title: string;
  language: string;
  code: string;
  updatedAt: string;
}

export interface SubjectDetail extends SubjectSummary {
  practicals: PracticalItem[];
}

export async function getSubjectsWithCounts(): Promise<SubjectSummary[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("subjects");

  const subjects = await prisma.subject.findMany({
    orderBy: { createdAt: "asc" },
    include: {
      _count: {
        select: { practicals: true },
      },
    },
  });

  return subjects.map((subject) => ({
    id: subject.id,
    shortCode: subject.shortCode,
    name: subject.name,
    description: subject.description,
    practicalCount: subject._count.practicals,
    updatedAt: subject.updatedAt.toISOString(),
  }));
}

async function getCachedSubjectByShortCode(normalizedCode: string): Promise<SubjectDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("subjects", `subject-${normalizedCode}`);

  const subject = await prisma.subject.findFirst({
    where: {
      shortCode: {
        equals: normalizedCode,
        mode: "insensitive",
      },
    },
    include: {
      practicals: {
        orderBy: { number: "asc" },
      },
    },
  });

  if (!subject) return null;

  return {
    id: subject.id,
    shortCode: subject.shortCode,
    name: subject.name,
    description: subject.description,
    practicalCount: subject.practicals.length,
    updatedAt: subject.updatedAt.toISOString(),
    practicals: subject.practicals.map((p) => ({
      id: p.id,
      subjectId: p.subjectId,
      number: p.number,
      title: p.title,
      language: p.language,
      code: p.code,
      updatedAt: p.updatedAt.toISOString(),
    })),
  };
}

export async function getSubjectByShortCode(shortCode: string): Promise<SubjectDetail | null> {
  const normalized = decodeURIComponent(shortCode).trim().toUpperCase();
  if (!normalized) return null;
  return getCachedSubjectByShortCode(normalized);
}

export async function getAdminDashboardData() {
  await connection();
  const [subjects, practicals] = await Promise.all([
    prisma.subject.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        _count: {
          select: { practicals: true },
        },
      },
    }),
    prisma.practical.findMany({
      orderBy: [{ subject: { shortCode: "asc" } }, { number: "asc" }],
      include: {
        subject: {
          select: {
            id: true,
            shortCode: true,
            name: true,
          },
        },
      },
    }),
  ]);

  return {
    subjects: subjects.map((s) => ({
      id: s.id,
      shortCode: s.shortCode,
      name: s.name,
      description: s.description,
      practicalCount: s._count.practicals,
      updatedAt: s.updatedAt.toISOString(),
    })),
    practicals: practicals.map((p) => ({
      id: p.id,
      subjectId: p.subjectId,
      subjectShortCode: p.subject.shortCode,
      subjectName: p.subject.name,
      number: p.number,
      title: p.title,
      language: p.language,
      code: p.code,
      updatedAt: p.updatedAt.toISOString(),
    })),
  };
}
