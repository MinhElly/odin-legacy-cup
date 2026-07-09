import type { Match } from "@/types/database";
import { OdinCard } from "./OdinCard";
import { StatusBadge } from "./StatusBadge";

export function BracketCard({ match }: { match: Match }) {
  const winnerId = match.winner_participant_id;
  return (
    <OdinCard className="min-w-72">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="font-display text-xl uppercase text-odin-ember">{match.round_name}</p>
        <StatusBadge status={match.status} />
      </div>
      {[match.participant_a, match.participant_b].map((participant, index) => (
        <div
          key={participant?.id ?? `slot-${index}`}
          className={winnerId === participant?.id ? "mb-2 border border-odin-gold bg-odin-gold/15 p-3 font-display text-2xl uppercase text-odin-gold" : "mb-2 border border-odin-line bg-black/30 p-3 font-display text-2xl uppercase text-odin-white"}
        >
          {participant?.name ?? "TBD"}
        </div>
      ))}
      <p className="mt-4 font-display text-lg uppercase text-odin-muted">{match.match_code}</p>
    </OdinCard>
  );
}

