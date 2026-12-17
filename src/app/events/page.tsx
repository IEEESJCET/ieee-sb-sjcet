import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventsContent from "@/components/events/EventsContent";
import { getEventItems } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore events, workshops, hackathons, and technical sessions hosted by IEEE Student Branch SJCET Palai.",
};

async function EventsLoader() {
  await connection();
  const items = await getEventItems();
  return <EventsContent items={items} />;
}

export default function EventsPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        <Suspense
          fallback={
            <div className="w-full max-w-[1520px] mx-auto px-4 py-20 text-center font-calsans text-neutral-500">
              Loading events...
            </div>
          }
        >
          <EventsLoader />
        </Suspense>
      </main>

      {/* IEEE Gradient Footer */}
      <Footer />
    </div>
  );
}
