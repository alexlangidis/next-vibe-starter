import { HomeHero } from "@/components/shared/home-hero";
import { SiteHeader } from "@/components/shared/site-header";
import { StarterStatus } from "@/components/shared/starter-status";
import { getServerSession } from "@/features/auth/services/server-session";

export default async function Home() {
  const session = await getServerSession();
  const activeEmail = session?.user.email ?? null;

  return (
    <main>
      <SiteHeader />
      <HomeHero />
      <StarterStatus activeEmail={activeEmail} />
    </main>
  );
}
