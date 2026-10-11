import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import LogoTrack from "@/components/sections/LogoTrack";
import NotificationSection from "@/components/sections/NotificationSection";
import AboutSection from "@/components/sections/AboutSection";
import WhyJoinSection from "@/components/sections/WhyJoinSection";
import AnnualReportsSection from "@/components/sections/AnnualReportsSection";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        {/* Hero Section */}
        <HeroSection />

        {/* Auto-moving Logo Track */}
        <LogoTrack />

        {/* Notification Box Section */}
        <NotificationSection />

        {/* About Our Student Branch Section */}
        <AboutSection />

        {/* Why Join IEEE? Section */}
        <WhyJoinSection />

        {/* Annual Reports Section */}
        <AnnualReportsSection />
      </main>

      {/* Subtle Footer */}
      <footer className="w-full border-t border-black/10 py-8 bg-white text-center font-calsans text-black/60 text-sm">
        <p>© 2026 IEEE Student Branch SJCET. All rights reserved.</p>
      </footer>
    </div>
  );
}