import { Suspense } from "react";
import JobsPageClient from "./JobsPageClient";

export const dynamic = 'force-dynamic';

export default async function JobsPage({ searchParams }) {
  const params = await searchParams;
  return <JobsPageClient initialSearchParams={params} />;
}