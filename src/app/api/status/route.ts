import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUserId, touchActivity } from "@/lib/session";
import { prisma } from "@/lib/db";

const schema = z.object({
  status: z.enum([
    "ACTIVELY_LOOKING",
    "IN_CONVERSATIONS",
    "FOUND_ROOMMATE",
    "PAUSING",
  ]),
  metOnApp: z.enum(["MET_ON_APP", "MET_ELSEWHERE", "MET_THROUGH_MUTUAL"]).optional(),
  remindIn: z.string().optional(),
});

export async function POST(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid" }, { status: 400 });
  }

  const { status, metOnApp } = parsed.data;
  await touchActivity(userId);

  await prisma.user.update({
    where: { id: userId },
    data: { searchStatus: status },
  });

  if (status === "FOUND_ROOMMATE" && metOnApp) {
    await prisma.successMetric.create({
      data: { userId, source: metOnApp },
    });
  }

  // Mark nudge responded
  await prisma.statusNudge.updateMany({
    where: { userId, respondedAt: null },
    data: { respondedAt: new Date() },
  });

  return NextResponse.json({ ok: true });
}
