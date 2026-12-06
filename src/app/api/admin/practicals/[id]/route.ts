import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { handleApiError, requireAdmin } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";
import { practicalSchema } from "@/lib/validation";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = practicalSchema.parse(body);

    const existing = await prisma.practical.findUnique({
      where: { id },
      include: { subject: { select: { shortCode: true } } },
    });
    if (!existing) {
      return NextResponse.json({ error: "Practical not found." }, { status: 404 });
    }

    const targetSubject = await prisma.subject.findUnique({
      where: { id: parsed.subjectId },
    });
    if (!targetSubject) {
      return NextResponse.json({ error: "Selected subject does not exist." }, { status: 404 });
    }

    const conflict = await prisma.practical.findFirst({
      where: {
        id: { not: id },
        subjectId: parsed.subjectId,
        number: parsed.number,
      },
    });
    if (conflict) {
      return NextResponse.json(
        {
          error: `Practical ${parsed.number} already exists under ${targetSubject.shortCode}.`,
        },
        { status: 409 }
      );
    }

    const updated = await prisma.practical.update({
      where: { id },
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
    revalidatePath(`/subjects/${existing.subject.shortCode}`);
    revalidatePath(`/subjects/${targetSubject.shortCode}`);
    revalidatePath("/admin");

    return NextResponse.json({
      practical: {
        id: updated.id,
        subjectId: updated.subjectId,
        subjectShortCode: updated.subject.shortCode,
        subjectName: updated.subject.name,
        number: updated.number,
        title: updated.title,
        language: updated.language,
        code: updated.code,
        updatedAt: updated.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    return handleApiError(error, "Failed to update practical.");
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const deleted = await prisma.practical.delete({
      where: { id },
      include: {
        subject: {
          select: { shortCode: true },
        },
      },
    });

    revalidatePath("/");
    revalidatePath(`/subjects/${deleted.subject.shortCode}`);
    revalidatePath("/admin");

    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    return handleApiError(error, "Failed to delete practical.");
  }
}
