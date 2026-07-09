import type { ReactNode } from "react";

export function OdinBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-odin-black text-odin-white">
      <div className="pointer-events-none fixed inset-0 bg-odin-radial" />
      <div className="pointer-events-none fixed inset-0 opacity-40 [background-image:radial-gradient(circle_at_18%_20%,rgba(255,176,0,0.18)_0_2px,transparent_3px),radial-gradient(circle_at_80%_40%,rgba(255,106,0,0.14)_0_2px,transparent_3px),radial-gradient(circle_at_45%_70%,rgba(245,197,66,0.12)_0_1px,transparent_2px)] [background-size:140px_180px,190px_150px,110px_130px]" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 h-56 bg-[linear-gradient(to_top,#050505_15%,rgba(42,5,5,0.7),transparent)]" />
      <div className="pointer-events-none fixed -left-24 top-24 h-72 w-72 rounded-full bg-odin-red/20 blur-3xl" />
      <div className="pointer-events-none fixed -right-28 top-1/3 h-80 w-80 rounded-full bg-odin-orange/10 blur-3xl" />
      <main className="relative z-10">{children}</main>
    </div>
  );
}
