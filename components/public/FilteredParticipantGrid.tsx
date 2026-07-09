"use client";

import { DivisionTabs } from "@/components/odin/DivisionTabs";
import { OdinCard } from "@/components/odin/OdinCard";
import { DIVISION_LABELS } from "@/lib/constants";
import type { Participant } from "@/types/database";

export function FilteredParticipantGrid({ participants }: { participants: Participant[] }) {
  return (
    <DivisionTabs items={participants}>
      {(filtered) => (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((participant) => (
            <OdinCard key={participant.id}>
              <div className="flex items-start justify-between gap-3">
                <p className="font-display text-4xl uppercase leading-none text-odin-white">{participant.name}</p>
                {participant.seed ? <span className="border border-odin-gold bg-odin-gold/15 px-2 py-1 font-display text-lg text-odin-gold">Seed {participant.seed}</span> : null}
              </div>
              <p className="mt-3 font-display text-xl uppercase text-odin-ember">{DIVISION_LABELS[participant.divisionType]}</p>
              <div className="mt-5 space-y-2 border-t border-odin-line pt-4">
                {participant.members.map((member) => (
                  <p key={member.id} className="text-odin-muted">
                    {member.member_order}. {member.full_name} — {member.gender}
                  </p>
                ))}
              </div>
            </OdinCard>
          ))}
        </div>
      )}
    </DivisionTabs>
  );
}

