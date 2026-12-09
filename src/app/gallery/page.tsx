import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GalleryContent from "@/components/gallery/GalleryContent";
import { getGalleryItems } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore moments, events, and team memories from the IEEE Student Branch SJCET Palai.",
};

async function GalleryLoader() {
  await connection();
  const items = await getGalleryItems();
  return <GalleryContent items={items} />;
}

export default function GalleryPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        <Suspense
          fallback={
            <div className="w-full max-w-[1360px] mx-auto px-4 py-20 text-center font-calsans text-neutral-500">
              Loading gallery...
            </div>
          }
        >
          <GalleryLoader />
        </Suspense>
      </main>

      {/* IEEE Gradient Footer */}
      <Footer />
    </div>
  );
}
