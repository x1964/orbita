import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { waitlistTable } from "@/lib/schema";
import { eq, count } from "drizzle-orm";
import { z } from "zod";

const waitlistSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = waitlistSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const { name, email } = parsed.data;
    const normalizedEmail = email.toLowerCase().trim();

    const existing = await db
      .select()
      .from(waitlistTable)
      .where(eq(waitlistTable.email, normalizedEmail))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "This email is already on the waitlist." },
        { status: 409 }
      );
    }

    const [entry] = await db
      .insert(waitlistTable)
      .values({ name: name.trim(), email: normalizedEmail })
      .returning();

    const [{ count: total }] = await db.select({ count: count() }).from(waitlistTable);

    return NextResponse.json(
      {
        id: entry.id,
        name: entry.name,
        email: entry.email,
        createdAt: entry.createdAt.toISOString(),
        position: Number(total),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
