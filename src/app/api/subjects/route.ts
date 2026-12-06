import { connection, NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";

export async function GET() {
  await connection();
  try {
    const subjects = await prisma.subject.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        _count: {
          select: { practicals: true },
        },
      },
    });

    return NextResponse.json({
      subjects: subjects.map((subject) => ({
        id: subject.id,
        shortCode: subject.shortCode,
        name: subject.name,
        description: subject.description,
        practicalCount: subject._count.practicals,
        updatedAt: subject.updatedAt.toISOString(),
      })),
    });
  } catch (error) {
    return handleApiError(error, "Failed to load subjects.");
  }
}
