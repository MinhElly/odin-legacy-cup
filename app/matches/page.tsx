import { OdinBackground } from "@/components/odin/OdinBackground";
import { OdinSection } from "@/components/odin/OdinSection";
import { OdinSectionTitle } from "@/components/odin/OdinSectionTitle";
import { Footer } from "@/components/public/Footer";
import { FilteredMatchGrid } from "@/components/public/FilteredMatchGrid";
import { PublicNav } from "@/components/public/PublicNav";
import { matches } from "@/lib/mock-data";

export default function MatchesPage() {
  return (
    <OdinBackground>
      <PublicNav />
      <OdinSection>
        <OdinSectionTitle eyebrow="Matchups" title="Danh sách c?p d?u" description="T?t c? c?p d?u c?a ODIN LEGACY CUP 2026." />
        <FilteredMatchGrid matches={matches} />
      </OdinSection>
      <Footer />
    </OdinBackground>
  );
}

