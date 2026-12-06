import { Prisma } from "@prisma/client";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { AdminSession, getAdminSession } from "@/lib/auth";

export function revalidateSubjectData(...shortCodes: string[]) {
  revalidateTag("subjects", { expire: 0 });
  revalidatePath("/");
  revalidatePath("/admin");

  const uniqueCodes = new Set(
    shortCodes.map((code) => code.trim()).filter(Boolean)
  );
  for (const code of uniqueCodes) {
    revalidateTag(`subject-${code.toUpperCase()}`, { expire: 0 });
    revalidatePath(`/subjects/${code}`);
  }
}

export async function requireAdmin(): Promise<
  { session: AdminSession; error: null } | { session: null; error: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      session: null,
      error: NextResponse.json({ error: "Unauthorized. Please log in as admin." }, { status: 401 }),
    };
  }
  return { session, error: null };
}

export function handleApiError(error: unknown, fallbackMessage = "An unexpected error occurred.") {
  if (error instanceof ZodError) {
    const firstIssue = error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message || "Invalid input data.", issues: error.issues },
      { status: 400 }
    );
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "A record with this unique value already exists." },
        { status: 409 }
      );
    }
    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "The requested record was not found." },
        { status: 404 }
      );
    }
    if (error.code === "P2003") {
      return NextResponse.json(
        { error: "Invalid reference to a related record." },
        { status: 400 }
      );
    }
  }

  console.error(fallbackMessage, error);
  return NextResponse.json({ error: fallbackMessage }, { status: 500 });
}
