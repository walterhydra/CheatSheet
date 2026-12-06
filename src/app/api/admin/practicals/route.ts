import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { handleApiError, requireAdmin } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";
import { practicalSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const practicals = await prisma.practical.findMany({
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
    });

    return NextResponse.json({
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
    });
  } catch (error) {
    return handleApiError(error, "Failed to fetch practicals.");
  }
}

export async function POST(request: NextRequest) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const parsed = practicalSchema.parse(body);

    const subject = await prisma.subject.findUnique({
      where: { id: parsed.subjectId },
    });
    if (!subject) {
      return NextResponse.json({ error: "Selected subject does not exist." }, { status: 404 });
    }

    const duplicateNumber = await prisma.practical.findUnique({
      where: {
        subjectId_number: {
          subjectId: parsed.subjectId,
          number: parsed.number,
        },
      },
    });
    if (duplicateNumber) {
      return NextResponse.json(
        {
          error: `Practical ${parsed.number} already exists under ${subject.shortCode}. Edit it or choose another number.`,
        },
        { status: 409 }
      );
    }

    const created = await prisma.practical.create({
      data: {
        subjectId: parsed.subjectId,
        number: parsed.number,
        title: parsed.title,
        language: parsed.language,
        code: parsed.code,
      },
      include: {
        subject: {
          select: {
            id: true,
            shortCode: true,
            name: true,
          },
        },
      },
    });

    revalidatePath("/");
    revalidatePath(`/subjects/${subject.shortCode}`);
    revalidatePath("/admin");

    return NextResponse.json(
      {
        practical: {
          id: created.id,
          subjectId: created.subjectId,
          subjectShortCode: created.subject.shortCode,
          subjectName: created.subject.name,
          number: created.number,
          title: created.title,
          language: created.language,
          code: created.code,
          updatedAt: created.updatedAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error, "Failed to create practical.");
  }
}
