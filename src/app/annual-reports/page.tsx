import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnnualReportsContent from "@/components/annual-reports/AnnualReportsContent";

export const metadata: Metadata = {
  title: "Annual Reports",
  description:
    "Explore the annual branch reports, events, and milestones of IEEE Student Branch SJCET Palai.",
};

export default function AnnualReportsPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        <AnnualReportsContent />
      </main>

      <Footer />
    </div>
  );
}
