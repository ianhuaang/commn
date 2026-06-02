import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUserId, touchActivity } from "@/lib/session";
import { prisma } from "@/lib/db";
import { recordLike } from "@/lib/matching";

const bodySchema = z.object({
  profileId: z.string(),
  action: z.enum(["pass", "like"]),
});

export async function POST(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = bodySchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const { profileId, action } = parsed.data;
  if (profileId === userId) {
    return NextResponse.json({ error: "Invalid profile" }, { status: 400 });
  }

  await touchActivity(userId);

  if (action === "pass") {
    await prisma.skip.upsert({
      where: { fromUserId_toUserId: { fromUserId: userId, toUserId: profileId } },
      create: { fromUserId: userId, toUserId: profileId },
      update: {},
    });
    return NextResponse.json({ ok: true });
  }

  const result = await recordLike(userId, profileId);
  if (result.matched) {
    return NextResponse.json({ matchId: result.matchId });
  }
  return NextResponse.json({ ok: true, anonymous: true });
}
