import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { waitlistTable } from "@/lib/schema";
import { count } from "drizzle-orm";

export async function GET() {
  try {
    const [{ count: total }] = await db.select({ count: count() }).from(waitlistTable);
    return NextResponse.json({ count: Number(total) });
  } catch {
    return NextResponse.json({ error: "Failed to fetch count." }, { status: 500 });
  }
}
