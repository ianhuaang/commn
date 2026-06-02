import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/session";
import { prisma } from "@/lib/db";

/** Dev only: clear your likes/skips so the swipe feed repopulates */
export async function POST() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const userId = await getCurrentUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await prisma.like.deleteMany({ where: { fromUserId: userId } });
  await prisma.skip.deleteMany({ where: { fromUserId: userId } });

  return NextResponse.json({ ok: true });
}
