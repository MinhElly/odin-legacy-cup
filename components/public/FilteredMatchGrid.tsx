"use client";

import { DivisionTabs } from "@/components/odin/DivisionTabs";
import { MatchCard } from "@/components/odin/MatchCard";
import type { Match } from "@/types/database";

export function FilteredMatchGrid({ matches }: { matches: Match[] }) {
  return (
    <DivisionTabs items={matches}>
      {(filtered) => (
        <div className="grid gap-5 lg:grid-cols-2">
          {filtered.map((match) => <MatchCard key={match.id} match={match} />)}
        </div>
      )}
    </DivisionTabs>
  );
}

