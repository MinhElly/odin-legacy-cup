import { DIVISION_LABELS } from "@/lib/constants";
import type { Match } from "@/types/database";
import { OdinCard } from "./OdinCard";

export function ResultCard({ match }: { match: Match }) {
  const winner = match.winner_participant_id === match.participant_a?.id ? match.participant_a : match.participant_b;

  return (
    <OdinCard>
      <div className="mb-5 flex flex-wrap justify-between gap-3">
        <div>
          <p className="font-display text-2xl uppercase text-odin-ember">{match.match_code}</p>
          <p className="font-display text-xl uppercase text-odin-muted">
            {DIVISION_LABELS[match.divisionType]} — {match.round_name}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <ScoreRow name={match.participant_a?.name ?? "TBD"} scores={match.scores.map((score) => score.participant_a_score)} winner={winner?.id === match.participant_a?.id} />
        <ScoreRow name={match.participant_b?.name ?? "TBD"} scores={match.scores.map((score) => score.participant_b_score)} winner={winner?.id === match.participant_b?.id} />
      </div>

      <div className="mt-5 border-t border-odin-line pt-4 font-display text-2xl uppercase text-odin-gold">Winner: {winner?.name ?? "Chờ xác nhận"}</div>
    </OdinCard>
  );
}

function ScoreRow({ name, scores, winner }: { name: string; scores: number[]; winner: boolean }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-4">
      <p className={winner ? "font-display text-3xl uppercase text-odin-gold" : "font-display text-3xl uppercase text-odin-white"}>{name}</p>
      <div className="flex gap-3">
        {scores.map((score, index) => (
          <span key={index} className="min-w-9 text-center font-impact text-3xl text-odin-white">
            {score.toString().padStart(2, "0")}
          </span>
        ))}
      </div>
    </div>
  );
}
