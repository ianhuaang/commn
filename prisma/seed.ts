import { PrismaClient, SearchSituation, SearchStatus } from "@prisma/client";
import { hashPhone } from "../src/lib/contacts";
import { serializeNeighborhoods } from "../src/lib/neighborhoods";

const prisma = new PrismaClient();

const DEMO_PHONES = [
  "+15551000001",
  "+15551000002",
  "+15551000003",
  "+15551000004",
  "+15551000005",
];

async function main() {
  await prisma.successMetric.deleteMany();
  await prisma.statusNudge.deleteMany();
  await prisma.match.deleteMany();
  await prisma.skip.deleteMany();
  await prisma.like.deleteMany();
  await prisma.profilePrompt.deleteMany();
  await prisma.compatibilityAnswer.deleteMany();
  await prisma.contactHash.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const users = await Promise.all(
    DEMO_PHONES.map((phone, i) =>
      prisma.user.create({
        data: {
          phoneE164: phone,
          phoneVerified: true,
          firstName: ["Maya", "Jordan", "Alex", "Sam", "Riley"][i],
          lastName: ["Chen", "Patel", "Kim", "Rivera", "Nguyen"][i],
          age: [24, 27, 25, 23, 28][i],
          photoUrl: `https://i.pravatar.cc/400?img=${i + 10}`,
          photoGallery: JSON.stringify([
            `https://i.pravatar.cc/400?img=${i + 10}`,
            `https://i.pravatar.cc/400?img=${i + 20}`,
          ]),
          searchStatus: SearchStatus.ACTIVELY_LOOKING,
          searchSituation: [
            SearchSituation.LOOKING_SOLO,
            SearchSituation.FILLING_ROOM,
            SearchSituation.LOOKING_SOLO,
            SearchSituation.LOOKING_WITH_FRIEND,
            SearchSituation.LOOKING_SOLO,
          ][i],
          neighborhood: ["Williamsburg", "Bushwick", "East Village", "Astoria", "LES"][i],
          neighborhoods: serializeNeighborhoods(
            [
              ["Williamsburg", "Bushwick"],
              ["East Village", "LES"],
              ["Williamsburg", "Lower East Side"],
              ["Astoria", "LIC"],
              ["Bed-Stuy", "Bushwick"],
            ][i]
          ),
          budgetMin: 1400 + i * 100,
          budgetMax: 2000 + i * 100,
          moveInStart: new Date("2026-07-01"),
          moveInEnd: new Date("2026-09-01"),
          leaseLength: "TWELVE_MONTHS",
          roomType: "SHARED_BATH_FURNISHED",
          employer: ["Spotify", "Google", "Freelance", "NYU", "Bloomberg"][i],
          instagram: `@${["mayac", "jpatel", "alexk", "samr", "rileyn"][i]}`,
          onboardingComplete: true,
          contactsSyncedAt: new Date(),
        },
      })
    )
  );

  // Shared contact graph — mutual connection seed
  const sharedContacts = ["+15559990001", "+15559990002", "+15559990003"];
  for (const user of users) {
    for (const c of sharedContacts) {
      await prisma.contactHash.create({
        data: { userId: user.id, hash: await hashPhone(c) },
      });
    }
  }

  const prompts = [
    { key: "weeknights", response: "Cooking at home or a low-key bar" },
    { key: "living_value", response: "A calm, clean shared space" },
    { key: "social_life", response: "Out a few nights, home base matters" },
  ];

  for (const user of users) {
    for (let i = 0; i < prompts.length; i++) {
      await prisma.profilePrompt.create({
        data: {
          userId: user.id,
          promptKey: prompts[i].key,
          response: prompts[i].response,
          sortOrder: i,
        },
      });
    }
  }

  console.log("Seeded", users.length, "users. Demo login phone: +15551000001");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
