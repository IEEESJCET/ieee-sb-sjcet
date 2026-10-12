import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AchievementsContent from "@/components/achievements/AchievementsContent";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Explore the remarkable achievements, awards, and milestones of IEEE Student Branch SJCET Palai.",
};

export default function AchievementsPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        <AchievementsContent />
      </main>

      {/* IEEE Gradient Footer */}
      <Footer />
    </div>
  );
}
