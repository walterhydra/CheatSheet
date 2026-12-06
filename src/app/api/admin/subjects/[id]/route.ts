import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { handleApiError, requireAdmin } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";
import { subjectSchema } from "@/lib/validation";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = subjectSchema.parse(body);

    const existingSubject = await prisma.subject.findUnique({ where: { id } });
    if (!existingSubject) {
      return NextResponse.json({ error: "Subject not found." }, { status: 404 });
    }

    const conflicting = await prisma.subject.findFirst({
      where: {
        id: { not: id },
        shortCode: {
          equals: parsed.shortCode,
          mode: "insensitive",
        },
      },
    });
    if (conflicting) {
      return NextResponse.json(
        { error: `Subject short code "${parsed.shortCode}" is already used by another subject.` },
        { status: 409 }
      );
    }

    const updated = await prisma.subject.update({
      where: { id },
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
    revalidatePath(`/subjects/${existingSubject.shortCode}`);
    revalidatePath(`/subjects/${updated.shortCode}`);
    revalidatePath("/admin");

    return NextResponse.json({
      subject: {
        id: updated.id,
        shortCode: updated.shortCode,
        name: updated.name,
        description: updated.description,
        practicalCount: updated._count.practicals,
        updatedAt: updated.updatedAt.toISOString(),
      },
    });
  } catch (error) {
    return handleApiError(error, "Failed to update subject.");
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
    const deleted = await prisma.subject.delete({
      where: { id },
    });

    revalidatePath("/");
    revalidatePath(`/subjects/${deleted.shortCode}`);
    revalidatePath("/admin");

    return NextResponse.json({ deletedId: deleted.id });
  } catch (error) {
    return handleApiError(error, "Failed to delete subject.");
  }
}
