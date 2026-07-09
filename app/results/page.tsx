import { OdinBackground } from "@/components/odin/OdinBackground";
import { OdinSection } from "@/components/odin/OdinSection";
import { OdinSectionTitle } from "@/components/odin/OdinSectionTitle";
import { Footer } from "@/components/public/Footer";
import { FilteredResultGrid } from "@/components/public/FilteredResultGrid";
import { PublicNav } from "@/components/public/PublicNav";
import { matches } from "@/lib/mock-data";

export default function ResultsPage() {
  const finished = matches.filter((match) => match.status === "FINISHED");
  return (
    <OdinBackground>
      <PublicNav />
      <OdinSection>
        <OdinSectionTitle eyebrow="Results" title="K?t qu? thi d?u" description="Scoreboard chính th?c cho các tr?n dã k?t thúc." />
        <FilteredResultGrid matches={finished} />
      </OdinSection>
      <Footer />
    </OdinBackground>
  );
}

