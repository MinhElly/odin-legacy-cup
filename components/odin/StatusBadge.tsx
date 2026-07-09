import { STATUS_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { MatchStatus } from "@/types/database";

const styles: Record<MatchStatus, string> = {
  SCHEDULED: "border-odin-line bg-white/5 text-odin-white",
  LIVE: "border-odin-orange bg-odin-orange/15 text-odin-ember shadow-ember",
  FINISHED: "border-odin-gold/70 bg-odin-gold/15 text-odin-gold",
  CANCELLED: "border-odin-muted/40 bg-white/5 text-odin-muted",
};

export function StatusBadge({ status, className }: { status: MatchStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center border px-3 py-1 font-display text-base uppercase leading-none", styles[status], className)}>
      {STATUS_LABELS[status]}
    </span>
  );
}
