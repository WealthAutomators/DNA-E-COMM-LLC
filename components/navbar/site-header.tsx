"use client";

import { Navbar } from "@/components/navbar/navbar";
import { SearchBar } from "@/components/navbar/search-bar";
import { company } from "@/data/company";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50 bg-card/95 backdrop-blur-md">
      <div className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-2 text-[11px] uppercase tracking-[0.18em] sm:px-6 lg:px-8">
          <p className="truncate">Complimentary shipping over ${FREE_SHIPPING_THRESHOLD}</p>
          <a href={`mailto:${company.email}`} className="hidden shrink-0 hover:text-accent sm:inline">
            {company.email}
          </a>
        </div>
      </div>
      <Navbar />
      <SearchBar />
    </div>
  );
}
