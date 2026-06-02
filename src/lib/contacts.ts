/** Normalize E.164-ish phone for hashing (V1 dev — production uses proper libphonenumber) */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.startsWith("1") && digits.length === 11) return `+${digits}`;
  return digits.startsWith("+") ? raw : `+${digits}`;
}

export async function hashPhone(phone: string): Promise<string> {
  const normalized = normalizePhone(phone);
  const data = new TextEncoder().encode(normalized + (process.env.CONTACT_SALT ?? "rm-v1-dev"));
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export type MutualConnection = { name: string; userId?: string };

export async function getMutualConnections(
  viewerId: string,
  profileUserId: string
): Promise<{ names: string[]; count: number }> {
  const viewerHashes = await prismaContactHashes(viewerId);
  const profileHashes = await prismaContactHashes(profileUserId);
  const profileSet = new Set(profileHashes);

  const sharedHashes = viewerHashes.filter((h) => profileSet.has(h));
  if (sharedHashes.length === 0) return { names: [], count: 0 };

  // Find other users who share those contact hashes (mutual friends-of-friends)
  const { prisma } = await import("./db");
  const others = await prisma.contactHash.findMany({
    where: {
      hash: { in: sharedHashes },
      userId: { notIn: [viewerId, profileUserId] },
    },
    include: { user: { select: { id: true, firstName: true } } },
    distinct: ["userId"],
    take: 5,
  });

  const names = others
    .map((o) => o.user.firstName)
    .filter((n): n is string => Boolean(n));

  return { names, count: sharedHashes.length };
}

async function prismaContactHashes(userId: string): Promise<string[]> {
  const { prisma } = await import("./db");
  const rows = await prisma.contactHash.findMany({
    where: { userId },
    select: { hash: true },
  });
  return rows.map((r) => r.hash);
}
