import { connection, NextRequest, NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-utils";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  await connection();
  try {
    const { code } = await context.params;
    const decoded = decodeURIComponent(code).trim();

    const subject = await prisma.subject.findFirst({
      where: {
        shortCode: {
          equals: decoded,
          mode: "insensitive",
        },
      },
      include: {
        practicals: {
          orderBy: { number: "asc" },
        },
      },
    });

    if (!subject) {
      return NextResponse.json({ error: "Subject not found." }, { status: 404 });
    }

    return NextResponse.json({
      subject: {
        id: subject.id,
        shortCode: subject.shortCode,
        name: subject.name,
        description: subject.description,
        practicalCount: subject.practicals.length,
        practicals: subject.practicals,
      },
    });
  } catch (error) {
    return handleApiError(error, "Failed to load subject details.");
  }
}
