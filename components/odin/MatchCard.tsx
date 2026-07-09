import { DIVISION_LABELS } from "@/lib/constants";
import { formatTime } from "@/lib/utils";
import type { Match } from "@/types/database";
import { OdinCard } from "./OdinCard";
import { StatusBadge } from "./StatusBadge";

export function MatchCard({ match }: { match: Match }) {
  return (
    <OdinCard className="min-h-64">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-2xl uppercase text-odin-ember">{match.match_code}</p>
          <p className="font-display text-xl uppercase text-odin-muted">{match.round_name}</p>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <span className="border border-odin-red/70 bg-odin-red/20 px-3 py-1 font-display text-base uppercase text-odin-white">
            {DIVISION_LABELS[match.divisionType]}
          </span>
          <StatusBadge status={match.status} />
        </div>
      </div>

      <div className="my-8 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <p className="break-words text-right font-display text-3xl uppercase leading-none text-odin-white sm:text-4xl">
          {match.participant_a?.name ?? "TBD"}
        </p>
        <p className="px-2 font-impact text-4xl uppercase text-odin-orange sm:text-6xl">VS</p>
        <p className="break-words font-display text-3xl uppercase leading-none text-odin-white sm:text-4xl">
          {match.participant_b?.name ?? "TBD"}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-odin-line pt-4 font-display text-xl uppercase text-odin-muted">
        <span>{formatTime(match.scheduled_at)}</span>
        <span>{match.court ?? "Court TBD"}</span>
      </div>
    </OdinCard>
  );
}
