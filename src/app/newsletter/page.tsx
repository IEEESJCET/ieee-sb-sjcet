import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsletterContent from "@/components/newsletter/NewsletterContent";

export const metadata: Metadata = {
  title: "Newsletter",
  description:
    "Explore the latest editions, stories, and updates from the IEEE Student Branch SJCET Palai newsletter.",
};

export default function NewsletterPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        <NewsletterContent />
      </main>

      {/* IEEE Gradient Footer */}
      <Footer />
    </div>
  );
}
