import { OdinBackground } from "@/components/odin/OdinBackground";
import { OdinSection } from "@/components/odin/OdinSection";
import { OdinSectionTitle } from "@/components/odin/OdinSectionTitle";
import { Footer } from "@/components/public/Footer";
import { FilteredMatchGrid } from "@/components/public/FilteredMatchGrid";
import { PublicNav } from "@/components/public/PublicNav";
import { matches } from "@/lib/mock-data";

export default function SchedulePage() {
  return (
    <OdinBackground>
      <PublicNav />
      <OdinSection>
        <OdinSectionTitle eyebrow="Schedule" title="L?ch thi d?u" description="Theo dõi các tr?n s?p di?n ra, sân d?u và khung gi? c?a t?ng n?i dung." />
        <FilteredMatchGrid matches={matches} />
      </OdinSection>
      <Footer />
    </OdinBackground>
  );
}

