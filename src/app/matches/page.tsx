import Link from "next/link";
import { SquareImage } from "@/components/SquareImage";
import { redirect } from "next/navigation";
import { getCurrentUserId } from "@/lib/session";
import { prisma } from "@/lib/db";

export default async function MatchesPage() {
  const userId = await getCurrentUserId();
  if (!userId) redirect("/onboarding");

  const matches = await prisma.match.findMany({
    where: { OR: [{ userAId: userId }, { userBId: userId }] },
    include: { userA: true, userB: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-dvh px-5 py-8">
      <Link href="/feed" className="text-sm text-accent">
        ← Back to feed
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">Your matches</h1>
      <p className="mt-1 text-sm text-muted">
        Mutual likes — tap to see their full profile and connect.
      </p>

      {matches.length === 0 ? (
        <p className="mt-10 text-center text-muted">
          No matches yet. When someone you liked likes you back, they&apos;ll show up here.
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {matches.map((m) => {
            const other = m.userAId === userId ? m.userB : m.userA;
            return (
              <li key={m.id}>
                <Link
                  href={`/match/${m.id}`}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 active:bg-accent-light/30"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <SquareImage
                      src={other.photoUrl ?? "https://i.pravatar.cc/400?img=1"}
                      alt={other.firstName ?? ""}
                      size={64}
                      className="h-16 w-16 rounded-xl"
                    />
                  </div>
                  <div>
                    <p className="font-medium">
                      {other.firstName}
                      {other.lastName ? ` ${other.lastName}` : ""}
                    </p>
                    <p className="text-sm text-accent">View match →</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
