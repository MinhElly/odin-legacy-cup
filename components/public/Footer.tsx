import { EVENT_INFO } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-odin-line bg-odin-black/90">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr] lg:px-8">
        <div>
          <p className="font-display text-4xl uppercase text-odin-white">{EVENT_INFO.name}</p>
          <p className="mt-2 text-odin-muted">{EVENT_INFO.subtitle}</p>
        </div>
        <div className="font-display text-xl uppercase text-odin-white">
          <p>TBTC: {EVENT_INFO.contactName}</p>
          <p>SĐT: {EVENT_INFO.contactPhone}</p>
          <p>Gmail: {EVENT_INFO.contactEmail}</p>
        </div>
      </div>
    </footer>
  );
}
