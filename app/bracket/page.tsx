import { OdinBackground } from "@/components/odin/OdinBackground";
import { OdinSection } from "@/components/odin/OdinSection";
import { OdinSectionTitle } from "@/components/odin/OdinSectionTitle";
import { FilteredBracketGrid } from "@/components/public/FilteredBracketGrid";
import { Footer } from "@/components/public/Footer";
import { PublicNav } from "@/components/public/PublicNav";
import { matches } from "@/lib/mock-data";

export default function BracketPage() {
  return (
    <OdinBackground>
      <PublicNav />
      <OdinSection>
        <OdinSectionTitle eyebrow="Bracket" title="Nhánh d?u" description="Phiên b?n bracket co b?n cho phase 1, s?n sàng m? r?ng khi có b?c tham chính th?c." />
        <FilteredBracketGrid matches={matches} />
      </OdinSection>
      <Footer />
    </OdinBackground>
  );
}

