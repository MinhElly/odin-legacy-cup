"use client";

import { BracketCard } from "@/components/odin/BracketCard";
import { DivisionTabs } from "@/components/odin/DivisionTabs";
import type { Match } from "@/types/database";

export function FilteredBracketGrid({ matches }: { matches: Match[] }) {
  return (
    <DivisionTabs items={matches}>
      {(filtered) => (
        <div className="flex gap-5 overflow-x-auto pb-4">
          {filtered.map((match) => <BracketCard key={match.id} match={match} />)}
        </div>
      )}
    </DivisionTabs>
  );
}

