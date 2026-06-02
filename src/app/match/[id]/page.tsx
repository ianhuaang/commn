import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUserId } from "@/lib/session";
import { prisma } from "@/lib/db";
import { getMutualConnections } from "@/lib/contacts";
import { SquareImage } from "@/components/SquareImage";

function parseGallery(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((u): u is string => typeof u === "string")
      : [];
  } catch {
    return [];
  }
}

const btnPrimary =
  "block w-full rounded-2xl bg-accent px-6 py-4 text-center text-lg font-medium text-white active:scale-[0.98]";
const btnSecondary =
  "block w-full rounded-2xl bg-accent-light px-6 py-4 text-center text-lg font-medium text-accent active:scale-[0.98]";

export default async function MatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const userId = await getCurrentUserId();
  if (!userId) redirect("/onboarding");

  const { id } = await params;
  const match = await prisma.match.findUnique({
    where: { id },
    include: { userA: true, userB: true },
  });

  if (!match || (match.userAId !== userId && match.userBId !== userId)) {
    redirect("/feed");
  }

  const other = match.userAId === userId ? match.userB : match.userA;
  const mutuals = await getMutualConnections(userId, other.id);
  const gallery = parseGallery(other.photoGallery);
  const photoUrl = other.photoUrl ?? "https://i.pravatar.cc/400?img=12";

  if (!match.layer2SeenAt) {
    await prisma.match.update({
      where: { id },
      data: { layer2SeenAt: new Date() },
    });
  }

  const ig = other.instagram?.replace(/^@/, "").trim();
  const messageHref = ig
    ? `https://instagram.com/${ig}`
    : `sms:&body=${encodeURIComponent(`Hey ${other.firstName ?? "there"}! We matched on Mutual`)}`;

  const socialLinks = [
    other.instagram && {
      label: "Instagram",
      href: `https://instagram.com/${other.instagram.replace(/^@/, "")}`,
    },
    other.tiktok && {
      label: "TikTok",
      href: `https://tiktok.com/@${other.tiktok.replace(/^@/, "")}`,
    },
    other.linkedin && {
      label: "LinkedIn",
      href: other.linkedin.startsWith("http")
        ? other.linkedin
        : `https://${other.linkedin}`,
    },
    other.twitter && {
      label: "X",
      href: `https://x.com/${other.twitter.replace(/^@/, "")}`,
    },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <div className="relative z-0 min-h-dvh overflow-x-hidden bg-background px-5 py-8">
      <Link href="/matches" className="text-sm font-medium text-accent">
        ← All matches
      </Link>

      <section className="mt-6 text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-accent">
          It&apos;s a match
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-foreground">
          You matched with {other.firstName}
        </h1>
        <div className="mx-auto mt-6 w-28">
          <SquareImage
            src={photoUrl}
            alt={other.firstName ?? "Match"}
            size={112}
            className="rounded-2xl"
            priority
          />
        </div>
        {mutuals.names.length > 0 && (
          <p className="mt-4 text-muted">
            You both know {mutuals.names.join(", ")}
          </p>
        )}
      </section>

      <section className="relative z-10 mt-10 rounded-3xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-foreground">Profile unlocked</h2>
        <p className="mt-1 text-2xl font-medium text-foreground">
          {other.firstName} {other.lastName}
        </p>
        {(other.employer || other.school) && (
          <p className="mt-1 text-muted">{other.employer ?? other.school}</p>
        )}
        {socialLinks.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-accent/20 bg-accent-light px-3 py-1 text-sm font-medium text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
        {(other.incomeRange || other.creditRating || other.guarantorStatus) && (
          <div className="mt-4 space-y-1 text-sm text-muted">
            {other.guarantorStatus && <p>Guarantor: {other.guarantorStatus}</p>}
            {other.incomeRange && <p>Income: {other.incomeRange}</p>}
            {other.creditRating && <p>Credit: {other.creditRating}</p>}
          </div>
        )}
        {gallery.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {gallery.map((url, i) => (
              <SquareImage
                key={`${url}-${i}`}
                src={url}
                alt={`${other.firstName} photo ${i + 1}`}
                size={200}
                className="rounded-2xl"
              />
            ))}
          </div>
        )}
      </section>

      <section className="relative z-10 mt-8 space-y-3 pb-8">
        <a href={messageHref} target="_blank" rel="noreferrer" className={btnPrimary}>
          Send a message
        </a>
        <Link href="/feed" className={btnSecondary}>
          Keep browsing
        </Link>
      </section>
    </div>
  );
}
