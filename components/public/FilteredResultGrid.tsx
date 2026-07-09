"use client";

import { DivisionTabs } from "@/components/odin/DivisionTabs";
import { ResultCard } from "@/components/odin/ResultCard";
import type { Match } from "@/types/database";

export function FilteredResultGrid({ matches }: { matches: Match[] }) {
  return (
    <DivisionTabs items={matches}>
      {(filtered) => (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((match) => <ResultCard key={match.id} match={match} />)}
        </div>
      )}
    </DivisionTabs>
  );
}

