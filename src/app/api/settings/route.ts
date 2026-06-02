import { NextResponse } from "next/server";
import { getCurrentUserId } from "@/lib/session";
import { prisma } from "@/lib/db";
import { hashPhone } from "@/lib/contacts";

export async function GET() {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({
    contactsConsent: user.contactsConsent,
    contactsSyncedAt: user.contactsSyncedAt,
    social: {
      instagram: user.instagram ?? "",
      tiktok: user.tiktok ?? "",
      linkedin: user.linkedin ?? "",
      twitter: user.twitter ?? "",
    },
  });
}

export async function PATCH(req: Request) {
  const userId = await getCurrentUserId();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await req.json()) as Record<string, unknown>;

  if (body.revokeContacts) {
    await prisma.contactHash.deleteMany({ where: { userId } });
    await prisma.user.update({
      where: { id: userId },
      data: { contactsConsent: false, contactsSyncedAt: null },
    });
    return NextResponse.json({ ok: true });
  }

  if (body.contactsSynced && body.contactsConsent) {
    const clientHashes = body.contactHashes as string[] | undefined;
    const hashes =
      clientHashes && clientHashes.length > 0
        ? clientHashes
        : await Promise.all(
            ["+15559990001", "+15559990002", "+15559990003"].map((c) => hashPhone(c))
          );
    for (const hash of hashes) {
      await prisma.contactHash.upsert({
        where: { userId_hash: { userId, hash } },
        create: { userId, hash },
        update: {},
      });
    }
    await prisma.user.update({
      where: { id: userId },
      data: { contactsConsent: true, contactsSyncedAt: new Date() },
    });
  }

  const social = body.social as Record<string, string> | undefined;
  if (social) {
    await prisma.user.update({
      where: { id: userId },
      data: {
        instagram: social.instagram?.trim() || null,
        tiktok: social.tiktok?.trim() || null,
        linkedin: social.linkedin?.trim() || null,
        twitter: social.twitter?.trim() || null,
      },
    });
  }

  return NextResponse.json({ ok: true });
}
