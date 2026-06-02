import { prisma } from "./db";

const DEMO_PHONE_PREFIX = "+15551000";

export function isDemoUser(phoneE164: string): boolean {
  return phoneE164.startsWith(DEMO_PHONE_PREFIX);
}

/** Demo profiles auto-like back so local testing produces matches */
async function ensureDemoReciprocalLike(fromUserId: string, toUserId: string) {
  const target = await prisma.user.findUnique({
    where: { id: toUserId },
    select: { phoneE164: true },
  });
  if (!target || !isDemoUser(target.phoneE164)) return;

  await prisma.like.upsert({
    where: { fromUserId_toUserId: { fromUserId: toUserId, toUserId: fromUserId } },
    create: { fromUserId: toUserId, toUserId: fromUserId },
    update: {},
  });
}

async function ensureMatch(userAId: string, userBId: string) {
  const [userA, userB] = [userAId, userBId].sort();
  return prisma.match.upsert({
    where: { userAId_userBId: { userAId: userA, userBId: userB } },
    create: { userAId: userA, userBId: userB },
    update: {},
  });
}

/** Backfill reciprocal likes for demo profiles (fixes likes made before auto-match) */
export async function backfillDemoReciprocals(userId: string) {
  const outgoing = await prisma.like.findMany({
    where: { fromUserId: userId },
    include: { toUser: { select: { id: true, phoneE164: true } } },
  });

  for (const like of outgoing) {
    if (!isDemoUser(like.toUser.phoneE164)) continue;
    await ensureDemoReciprocalLike(userId, like.toUserId);
    await ensureMatch(userId, like.toUserId);
  }
}

/** Record anonymous like; create Match if reciprocal like exists */
export async function recordLike(fromUserId: string, toUserId: string) {
  await prisma.like.upsert({
    where: { fromUserId_toUserId: { fromUserId, toUserId } },
    create: { fromUserId, toUserId },
    update: {},
  });

  await ensureDemoReciprocalLike(fromUserId, toUserId);

  const reciprocal = await prisma.like.findUnique({
    where: { fromUserId_toUserId: { fromUserId: toUserId, toUserId: fromUserId } },
  });

  if (!reciprocal) return { matched: false as const };

  const match = await ensureMatch(fromUserId, toUserId);
  return { matched: true as const, matchId: match.id };
}

export function passesHardFilters(
  viewer: {
    budgetMin: number | null;
    budgetMax: number | null;
    moveInStart: Date | null;
    moveInEnd: Date | null;
    neighborhood: string | null;
    leaseLength: string | null;
    roomType: string | null;
  },
  candidate: typeof viewer
): boolean {
  if (viewer.budgetMax && candidate.budgetMin && candidate.budgetMin > viewer.budgetMax)
    return false;
  if (viewer.budgetMin && candidate.budgetMax && candidate.budgetMax < viewer.budgetMin)
    return false;
  if (
    viewer.moveInEnd &&
    candidate.moveInStart &&
    candidate.moveInStart > viewer.moveInEnd
  )
    return false;
  if (
    viewer.moveInStart &&
    candidate.moveInEnd &&
    candidate.moveInEnd < viewer.moveInStart
  )
    return false;
  return true;
}
