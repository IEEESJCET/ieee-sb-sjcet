import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Metadata } from "next";
import { getSocietyBySlug, SOCIETIES } from "@/config/societies";
import { getSocietyEvents } from "@/lib/events";
import { resolveSocietyExecomImages } from "@/lib/societies";
import SocietyPageContent from "@/components/society/SocietyPageContent";

export const instant = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(SOCIETIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const society = getSocietyBySlug(slug);
  if (!society) return {};

  return {
    title: `${society.chapterName} | IEEE SB SJCET`,
    description: `Explore the ${society.name} (${society.chapterName}) at IEEE Student Branch SJCET.`,
  };
}

async function SocietyAsyncContent({ params }: PageProps) {
  await connection();
  const { slug } = await params;
  const society = getSocietyBySlug(slug);

  if (!society) {
    notFound();
  }

  const [resolvedSociety, societyEvents] = await Promise.all([
    resolveSocietyExecomImages(society),
    getSocietyEvents(society.slug),
  ]);

  return <SocietyPageContent society={resolvedSociety} events={societyEvents} />;
}

export default function SocietyPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <SocietyAsyncContent params={params} />
    </Suspense>
  );
}