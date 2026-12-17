import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AchievementsContent from "@/components/achievements/AchievementsContent";
import { ACHIEVEMENTS } from "@/config/achievements";
import { resolveAchievementImages } from "@/lib/achievements";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Explore the remarkable achievements, awards, and milestones of IEEE Student Branch SJCET Palai.",
};

async function AchievementsLoader() {
  await connection();
  const resolved = await resolveAchievementImages(ACHIEVEMENTS);
  return <AchievementsContent achievements={resolved} />;
}

export default function AchievementsPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        <Suspense
          fallback={
            <div className="w-full max-w-[1360px] mx-auto px-4 py-20 text-center font-calsans text-neutral-500">
              Loading achievements...
            </div>
          }
        >
          <AchievementsLoader />
        </Suspense>
      </main>

      {/* IEEE Gradient Footer */}
      <Footer />
    </div>
  );
}
