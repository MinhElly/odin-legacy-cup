"use client";

import { useMemo, useState } from "react";
import { DIVISION_FILTERS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { DivisionType } from "@/types/database";

export type DivisionFilter = DivisionType | "ALL";

export function DivisionTabs<T extends { divisionType: DivisionType }>({
  items,
  children,
}: {
  items: T[];
  children: (filtered: T[], active: DivisionFilter) => React.ReactNode;
}) {
  const [active, setActive] = useState<DivisionFilter>("ALL");
  const filtered = useMemo(() => (active === "ALL" ? items : items.filter((item) => item.divisionType === active)), [active, items]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2 border-b border-odin-line pb-4">
        {DIVISION_FILTERS.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActive(filter.value)}
            className={cn(
              "border px-4 py-2 font-display text-lg uppercase leading-none transition",
              active === filter.value
                ? "border-odin-gold bg-odin-gold text-odin-black"
                : "border-odin-line bg-odin-softBlack/70 text-odin-white hover:border-odin-orange hover:text-odin-ember",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
      {children(filtered, active)}
    </div>
  );
}
