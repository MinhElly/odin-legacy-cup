import { MapPin, Phone, Mail } from "lucide-react";
import { OdinBackground } from "@/components/odin/OdinBackground";
import { OdinCard } from "@/components/odin/OdinCard";
import { OdinSection } from "@/components/odin/OdinSection";
import { OdinSectionTitle } from "@/components/odin/OdinSectionTitle";
import { Footer } from "@/components/public/Footer";
import { PublicNav } from "@/components/public/PublicNav";
import { EVENT_INFO } from "@/lib/constants";

export default function VenuePage() {
  return (
    <OdinBackground>
      <PublicNav />
      <OdinSection>
        <OdinSectionTitle eyebrow="Arena" title="Địa điểm thi đấu" description="Không gian thi đấu cho ODIN LEGACY CUP 2026." />
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <OdinCard className="min-h-96">
            <div className="flex h-full min-h-80 items-center justify-center border border-odin-line bg-[radial-gradient(circle_at_center,rgba(255,106,0,0.22),rgba(42,5,5,0.8)_45%,rgba(0,0,0,0.92))] text-center">
              <div>
                <MapPin className="mx-auto h-14 w-14 text-odin-orange" />
                <p className="mt-4 font-display text-6xl uppercase leading-none text-odin-white">{EVENT_INFO.venue}</p>
              </div>
            </div>
          </OdinCard>
          <OdinCard>
            <p className="font-display text-4xl uppercase text-odin-white">Liên hệ ban tổ chức</p>
            <div className="mt-6 space-y-5 text-lg text-odin-muted">
              <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-odin-ember" /> {EVENT_INFO.venue}</p>
              <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-odin-ember" /> {EVENT_INFO.contactName}: {EVENT_INFO.contactPhone}</p>
              <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-odin-ember" /> {EVENT_INFO.contactEmail}</p>
            </div>
          </OdinCard>
        </div>
      </OdinSection>
      <Footer />
    </OdinBackground>
  );
}
