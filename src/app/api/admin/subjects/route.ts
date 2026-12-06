import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { handleApiError, requireAdmin } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";
import { subjectSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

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
    return handleApiError(error, "Failed to fetch subjects.");
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const parsed = subjectSchema.parse(body);

    const existing = await prisma.subject.findFirst({
      where: {
        shortCode: {
          equals: parsed.shortCode,
          mode: "insensitive",
        },
      },
    });
    if (existing) {
      return NextResponse.json(
        { error: `Subject short code "${parsed.shortCode}" already exists.` },
        { status: 409 }
      );
    }

    const created = await prisma.subject.create({
      data: {
        shortCode: parsed.shortCode,
        name: parsed.name,
        description: parsed.description,
      },
      include: {
        _count: {
          select: { practicals: true },
        },
      },
    });

    revalidatePath("/");
    revalidatePath(`/subjects/${created.shortCode}`);
    revalidatePath("/admin");

    return NextResponse.json(
      {
        subject: {
          id: created.id,
          shortCode: created.shortCode,
          name: created.name,
          description: created.description,
          practicalCount: created._count.practicals,
          updatedAt: created.updatedAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error, "Failed to create subject.");
  }
}
