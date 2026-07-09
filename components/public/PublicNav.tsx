import Link from "next/link";
import { EVENT_INFO } from "@/lib/constants";

const links = [
  { href: "/schedule", label: "Lịch" },
  { href: "/matches", label: "Cặp đấu" },
  { href: "/results", label: "Kết quả" },
  { href: "/bracket", label: "Bracket" },
  { href: "/participants", label: "VĐV" },
  { href: "/venue", label: "Địa điểm" },
];

export function PublicNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-odin-line bg-odin-black/82 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-display text-3xl uppercase leading-none text-odin-white">
          ODIN <span className="text-odin-ember">LEGACY</span>
        </Link>
        <div className="hidden flex-wrap items-center gap-5 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="font-display text-lg uppercase text-odin-muted transition hover:text-odin-ember">
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="/admin/login" className="border border-odin-line px-3 py-2 font-display text-base uppercase text-odin-muted hover:border-odin-orange hover:text-odin-ember">
          Admin
        </Link>
      </nav>
      <div className="border-t border-odin-line px-4 py-2 text-center font-display text-base uppercase text-odin-muted md:hidden">{EVENT_INFO.subtitle}</div>
    </header>
  );
}
