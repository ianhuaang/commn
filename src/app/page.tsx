import { redirect } from "next/navigation";
import { getCurrentUserId } from "@/lib/session";
import { prisma } from "@/lib/db";

export default async function HomePage() {
  const userId = await getCurrentUserId();
  if (!userId) {
    redirect("/onboarding");
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user?.onboardingComplete) {
    redirect("/onboarding");
  }

  redirect("/feed");
}
