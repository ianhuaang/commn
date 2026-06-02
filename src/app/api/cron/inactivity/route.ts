import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

/**
 * V1 inactivity nudge cron (call via external scheduler or manual hit).
 * - 7 days inactive + ACTIVELY_LOOKING → create nudge (push stub)
 * - 48h after nudge with no response → auto-pause profile
 */
export async function POST(req: Request) {
  const auth = req.headers.get("authorization");
  if (process.env.CRON_SECRET && auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const fortyEightHoursAgo = new Date(now.getTime() - 48 * 60 * 60 * 1000);

  const inactive = await prisma.user.findMany({
    where: {
      searchStatus: "ACTIVELY_LOOKING",
      lastActiveAt: { lt: sevenDaysAgo },
      onboardingComplete: true,
    },
  });

  let nudgesCreated = 0;
  let autoPaused = 0;

  for (const user of inactive) {
    const pendingNudge = await prisma.statusNudge.findFirst({
      where: {
        userId: user.id,
        type: "INACTIVITY_7D",
        respondedAt: null,
      },
      orderBy: { sentAt: "desc" },
    });

    if (!pendingNudge) {
      await prisma.statusNudge.create({
        data: { userId: user.id, type: "INACTIVITY_7D" },
      });
      nudgesCreated++;
      // Production: send push notification with link to /status
      continue;
    }

    if (pendingNudge.sentAt < fortyEightHoursAgo) {
      await prisma.user.update({
        where: { id: user.id },
        data: { searchStatus: "PAUSING" },
      });
      await prisma.statusNudge.update({
        where: { id: pendingNudge.id },
        data: { autoPaused: true, respondedAt: now },
      });
      autoPaused++;
    }
  }

  return NextResponse.json({ nudgesCreated, autoPaused });
}
