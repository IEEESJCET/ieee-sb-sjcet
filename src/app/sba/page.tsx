import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SbaPageContent from "@/components/sba/SbaPageContent";
import {
  SBA_COORDINATORS,
  SBA_DEPARTMENTS,
  SBA_HEAD,
  SUB_SBAS,
} from "@/config/sba";
import { resolveSbaData } from "@/lib/sba";

export const metadata: Metadata = {
  title: "Student Branch Ambassadors (SBA)",
  description:
    "Meet the Student Branch Ambassadors, Coordinators, Sub-SBAs, Department Ambassadors, and Class Ambassadors of IEEE Student Branch SJCET Palai.",
};

async function SbaAsyncContent() {
  await connection();
  const resolved = await resolveSbaData(
    SBA_HEAD,
    SBA_COORDINATORS,
    SUB_SBAS,
    SBA_DEPARTMENTS
  );
  return (
    <SbaPageContent
      head={resolved.head}
      coordinators={resolved.coordinators}
      subSbas={resolved.subSbas}
      departments={resolved.departments}
    />
  );
}

export default function SbaPage() {
  return (
    <div className="min-h-screen w-full bg-white text-black flex flex-col font-calsans antialiased overflow-x-hidden">
      <Navbar />

      <Suspense
        fallback={
          <div className="flex-1 w-full max-w-[1440px] mx-auto px-4 py-20 text-center font-calsans text-neutral-500">
            Loading SBA directory...
          </div>
        }
      >
        <SbaAsyncContent />
      </Suspense>

      <Footer />
    </div>
  );
}
