import type { Metadata } from "next";
import { SearchPageClient } from "@/components/search/search-page-client";

export const metadata: Metadata = {
  title: "Search",
  description: "A quiet concierge for the rooms and pieces of INFINITE AURA.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return <main id="main-content"><h1 className="sr-only">Search INFINITE AURA</h1><SearchPageClient /></main>;
}
