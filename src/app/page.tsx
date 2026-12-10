import { Suspense } from "react";
import { connection } from "next/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import LogoTrack from "@/components/sections/LogoTrack";
import NotificationSection from "@/components/sections/NotificationSection";
import AboutSection from "@/components/sections/AboutSection";
import WhyJoinSection from "@/components/sections/WhyJoinSection";
import AnnualReportsSection from "@/components/sections/AnnualReportsSection";
import { getGalleryItems } from "@/lib/gallery";

async function HeroSectionWithGallery() {
  await connection();
  const galleryItems = await getGalleryItems();
  return <HeroSection galleryItems={galleryItems} />;
}

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        {/* Hero Section */}
        <Suspense fallback={<HeroSection />}>
          <HeroSectionWithGallery />
        </Suspense>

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

      {/* IEEE Gradient Footer */}
      <Footer />
    </div>
  );
}