import Link from "next/link";
import type { ReactNode } from "react";
import { BarChart3, CalendarDays, Medal, Settings, Shield, Swords, Trophy, Users } from "lucide-react";

const adminLinks = [
  { href: "/admin/dashboard", label: "Tổng quan", icon: BarChart3 },
  { href: "/admin/divisions", label: "Nội dung", icon: Trophy },
  { href: "/admin/participants", label: "VĐV/Đội", icon: Users },
  { href: "/admin/matches", label: "Trận đấu", icon: Swords },
  { href: "/admin/sponsors", label: "Tài trợ", icon: Medal },
  { href: "/admin/settings", label: "Sự kiện", icon: Settings },
];

export function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-odin-black text-odin-white">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-odin-line bg-odin-softBlack/95 p-5 lg:border-b-0 lg:border-r">
          <Link href="/" className="flex items-center gap-3 font-display text-3xl uppercase">
            <Shield className="h-8 w-8 text-odin-ember" />
            ODIN Admin
          </Link>
          <nav className="mt-8 grid gap-2">
            {adminLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="flex items-center gap-3 border border-odin-line bg-black/30 px-4 py-3 font-display text-xl uppercase text-odin-muted transition hover:border-odin-orange hover:bg-odin-red/20 hover:text-odin-ember">
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="bg-odin-radial p-4 sm:p-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-odin-line pb-5">
            <div>
              <p className="font-display text-xl uppercase text-odin-ember">Ban tổ chức</p>
              <h1 className="font-display text-5xl uppercase leading-none text-odin-white">{title}</h1>
            </div>
            <CalendarDays className="h-9 w-9 text-odin-orange" />
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
