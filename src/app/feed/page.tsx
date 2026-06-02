import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUserId, touchActivity } from "@/lib/session";
import { prisma } from "@/lib/db";
import { getMutualConnections } from "@/lib/contacts";
import { backfillDemoReciprocals, passesHardFilters } from "@/lib/matching";
import { parseNeighborhoods } from "@/lib/neighborhoods";
import { ProfileCard, type FeedProfile } from "@/components/ProfileCard";
import { SwipeActions } from "@/components/SwipeActions";
import { FeedEmptyState } from "@/components/FeedEmptyState";

function toFeedProfile(
  user: {
    id: string;
    firstName: string | null;
    age: number | null;
    photoUrl: string | null;
    searchStatus: string;
    searchSituation: string | null;
    neighborhood: string | null;
    neighborhoods: string;
    moveInStart: Date | null;
    moveInEnd: Date | null;
    budgetMin: number | null;
    budgetMax: number | null;
    roomType: string | null;
    prompts: { promptKey: string; response: string }[];
  },
  mutuals: { names: string[]; count: number }
): FeedProfile {
  return {
    id: user.id,
    firstName: user.firstName ?? "Someone",
    age: user.age ?? 25,
    photoUrl: user.photoUrl ?? "https://i.pravatar.cc/400?img=12",
    searchStatus: user.searchStatus,
    searchSituation: user.searchSituation ?? "LOOKING_SOLO",
    neighborhoods: parseNeighborhoods(user.neighborhoods, user.neighborhood),
    moveInStart: user.moveInStart?.toISOString() ?? null,
    moveInEnd: user.moveInEnd?.toISOString() ?? null,
    budgetMin: user.budgetMin,
    budgetMax: user.budgetMax,
    roomType: user.roomType,
    prompts: user.prompts.map((p) => ({
      promptKey: p.promptKey,
      response: p.response,
    })),
    mutualNames: mutuals.names,
    mutualCount: mutuals.count,
  };
}

export default async function FeedPage() {
  const userId = await getCurrentUserId();
  if (!userId) redirect("/onboarding");

  const viewer = await prisma.user.findUnique({
    where: { id: userId },
    include: { prompts: { orderBy: { sortOrder: "asc" } } },
  });
  if (!viewer?.onboardingComplete) redirect("/onboarding");

  await touchActivity(userId);
  await backfillDemoReciprocals(userId);

  const matchCount = await prisma.match.count({
    where: { OR: [{ userAId: userId }, { userBId: userId }] },
  });

  const [liked, skipped] = await Promise.all([
    prisma.like.findMany({ where: { fromUserId: userId }, select: { toUserId: true } }),
    prisma.skip.findMany({ where: { fromUserId: userId }, select: { toUserId: true } }),
  ]);
  const seenIds = new Set([
    ...liked.map((l) => l.toUserId),
    ...skipped.map((s) => s.toUserId),
  ]);

  const candidates = await prisma.user.findMany({
    where: {
      id: { not: userId },
      onboardingComplete: true,
      searchStatus: { in: ["ACTIVELY_LOOKING", "IN_CONVERSATIONS"] },
    },
    include: { prompts: { orderBy: { sortOrder: "asc" } } },
    orderBy: { createdAt: "asc" },
  });

  const unseen = candidates.filter((c) => !seenIds.has(c.id));
  const strictMatch = unseen.filter((c) => passesHardFilters(viewer, c));
  const next = strictMatch[0] ?? unseen[0];
  const relaxedFilters = strictMatch.length === 0 && unseen.length > 0;

  if (!next) {
    const allSeen = candidates.length > 0 && unseen.length === 0;

    return <FeedEmptyState allSeen={allSeen} matchCount={matchCount} />;
  }

  const mutuals = await getMutualConnections(userId, next.id);
  const profile = toFeedProfile(next, mutuals);

  return (
    <main className="min-h-dvh bg-background">
      <header className="flex items-center justify-between px-4 pt-3">
        <Link href="/matches" className="text-sm font-medium text-accent">
          Matches{matchCount > 0 ? ` (${matchCount})` : ""}
        </Link>
        <Link href="/settings" className="text-sm font-medium text-accent">
          Settings
        </Link>
      </header>
      {relaxedFilters && (
        <p className="mx-4 mb-2 rounded-xl bg-amber-50 px-3 py-2 text-center text-xs text-amber-900">
          Showing the closest match — budget or move-in dates don&apos;t fully overlap.
        </p>
      )}
      <ProfileCard profile={profile} />
      <SwipeActions profileId={profile.id} />
    </main>
  );
}
