import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EXECOM_YEARS } from "@/config/execom";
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
  const { year } = await params;
  const execom = EXECOM_YEARS[year];

  if (!execom) {
    notFound();
  }

  return <ExecomPageContent execom={execom} />;
}

export default function ExecomYearPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ExecomAsyncContent params={params} />
    </Suspense>
  );
}

