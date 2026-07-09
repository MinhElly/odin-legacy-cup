import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function OdinCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-odin-line bg-odin-softBlack/82 p-5 shadow-blood backdrop-blur transition hover:border-odin-orange/60 hover:shadow-ember",
        "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-odin-orange before:to-transparent before:opacity-60",
        className,
      )}
    >
      {children}
    </div>
  );
}
