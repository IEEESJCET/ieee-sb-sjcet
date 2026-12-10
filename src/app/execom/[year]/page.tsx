import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Metadata } from "next";
import { EXECOM_YEARS } from "@/config/execom";
import { resolveExecomYearImages } from "@/lib/execom";
import ExecomPageContent from "@/components/execom/ExecomPageContent";

interface PageProps {
  params: Promise<{ year: string }>;
}

export function generateStaticParams() {
  return Object.keys(EXECOM_YEARS).map((year) => ({ year }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { year } = await params;
  const execom = EXECOM_YEARS[year];
  if (!execom) return {};

  return {
    title: execom.title,
    description: execom.subtitle,
  };
}

async function ExecomAsyncContent({ params }: PageProps) {
  await connection();
  const { year } = await params;
  const execom = EXECOM_YEARS[year];

  if (!execom) {
    notFound();
  }

  const resolvedExecom = await resolveExecomYearImages(execom);

  return <ExecomPageContent execom={resolvedExecom} />;
}

export default function ExecomYearPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ExecomAsyncContent params={params} />
    </Suspense>
  );
}

