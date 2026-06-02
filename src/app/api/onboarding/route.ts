import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createSession } from "@/lib/session";
import { hashPhone, normalizePhone } from "@/lib/contacts";
import {
  COMPATIBILITY_DIMENSIONS,
  CREDIT_RANGES,
  GUARANTOR_OPTIONS,
  INCOME_BRACKETS,
} from "@/lib/constants";
import type { Importance } from "@prisma/client";
import { serializeNeighborhoods } from "@/lib/neighborhoods";

type PromptSlot = { promptKey: string; response: string };
type CompatEntry = { self: string; want: string; importance: string };
type Qualifiers = {
  guarantorStatus?: string;
  incomeRange?: string;
  creditRating?: string;
  visaStatus?: string;
  brokerFeeTolerance?: boolean;
};
type Social = Record<string, string>;

export async function POST(req: Request) {
  const body = (await req.json()) as Record<string, unknown>;
  const phone = normalizePhone(String(body.phone ?? "+15551000001"));
  const code = String(body.code ?? "123456");

  if (code !== "123456" && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Invalid code" }, { status: 400 });
  }

  let user = await prisma.user.findUnique({ where: { phoneE164: phone } });
  if (!user) {
    user = await prisma.user.create({
      data: { phoneE164: phone, phoneVerified: true },
    });
  } else {
    await prisma.user.update({
      where: { id: user.id },
      data: { phoneVerified: true },
    });
  }

  const contactsConsent = Boolean(body.contactsConsent);
  const contactsSynced = Boolean(body.contactsSynced);

  if (contactsSynced && contactsConsent) {
    const clientHashes = body.contactHashes as string[] | undefined;
    const hashesToStore =
      clientHashes && clientHashes.length > 0
        ? clientHashes
        : await Promise.all(
            ["+15559990001", "+15559990002", "+15559990003"].map((c) => hashPhone(c))
          );

    for (const hash of hashesToStore) {
      await prisma.contactHash.upsert({
        where: { userId_hash: { userId: user.id, hash } },
        create: { userId: user.id, hash },
        update: {},
      });
    }
    await prisma.user.update({
      where: { id: user.id },
      data: { contactsSyncedAt: new Date(), contactsConsent: true },
    });
  }

  const promptSlots = (body.promptSlots as PromptSlot[] | undefined) ?? [];
  const compatibility = (body.compatibility as Record<string, CompatEntry>) ?? {};
  const qualifiers = (body.qualifiers as Qualifiers) ?? {};
  const social = (body.social as Social) ?? {};
  const neighborhoodList = Array.isArray(body.neighborhoods)
    ? (body.neighborhoods as string[]).filter(Boolean)
    : body.neighborhood
      ? [String(body.neighborhood)]
      : ["Williamsburg"];

  const incomeLabel = INCOME_BRACKETS.find(
    (b) => b.value === qualifiers.incomeRange
  )?.label;
  const creditLabel = CREDIT_RANGES.find(
    (b) => b.value === qualifiers.creditRating
  )?.label;

  await prisma.user.update({
    where: { id: user.id },
    data: {
      firstName: String(body.firstName ?? "You"),
      age: Number(body.age ?? 25),
      photoUrl: String(body.photoUrl ?? "https://i.pravatar.cc/400?img=5"),
      searchSituation: (body.searchSituation as never) ?? "LOOKING_SOLO",
      budgetMin: Number(body.budgetMin) || 1500,
      budgetMax: Number(body.budgetMax) || 2500,
      moveInStart: body.moveInStart
        ? new Date(String(body.moveInStart))
        : new Date("2026-07-01"),
      moveInEnd: body.moveInEnd
        ? new Date(String(body.moveInEnd))
        : new Date("2026-09-01"),
      neighborhood: neighborhoodList[0] ?? "Williamsburg",
      neighborhoods: serializeNeighborhoods(neighborhoodList),
      leaseLength: (body.leaseLength as never) ?? "TWELVE_MONTHS",
      roomType: (body.roomType as never) ?? "SHARED_BATH_FURNISHED",
      guarantorStatus:
        GUARANTOR_OPTIONS.find((g) => g.value === qualifiers.guarantorStatus)?.label ??
        qualifiers.guarantorStatus,
      incomeRange: incomeLabel ?? qualifiers.incomeRange,
      creditRating: creditLabel ?? qualifiers.creditRating,
      visaStatus: qualifiers.visaStatus,
      brokerFeeTolerance: qualifiers.brokerFeeTolerance,
      instagram: social.instagram?.trim() || null,
      tiktok: social.tiktok?.trim() || null,
      linkedin: social.linkedin?.trim() || null,
      twitter: social.twitter?.trim() || null,
      searchStatus: "ACTIVELY_LOOKING",
      onboardingComplete: true,
      contactsConsent,
      photoGallery: JSON.stringify([
        String(body.photoUrl ?? "https://i.pravatar.cc/400?img=5"),
      ]),
    },
  });

  await prisma.profilePrompt.deleteMany({ where: { userId: user.id } });
  for (let i = 0; i < promptSlots.length; i++) {
    const p = promptSlots[i];
    if (p.promptKey && p.response.trim()) {
      await prisma.profilePrompt.create({
        data: {
          userId: user.id,
          promptKey: p.promptKey,
          response: p.response.trim(),
          sortOrder: i,
        },
      });
    }
  }

  await prisma.compatibilityAnswer.deleteMany({ where: { userId: user.id } });
  for (const dim of COMPATIBILITY_DIMENSIONS) {
    const entry = compatibility[dim.key];
    if (entry?.self && entry?.want && entry?.importance) {
      await prisma.compatibilityAnswer.create({
        data: {
          userId: user.id,
          dimension: dim.key,
          selfValue: entry.self,
          wantValue: entry.want,
          importance: entry.importance as Importance,
        },
      });
    }
  }

  await createSession(user.id);
  return NextResponse.json({ ok: true, userId: user.id });
}
