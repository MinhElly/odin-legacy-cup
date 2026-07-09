import { OdinBackground } from "@/components/odin/OdinBackground";
import { OdinSection } from "@/components/odin/OdinSection";
import { OdinSectionTitle } from "@/components/odin/OdinSectionTitle";
import { FilteredParticipantGrid } from "@/components/public/FilteredParticipantGrid";
import { Footer } from "@/components/public/Footer";
import { PublicNav } from "@/components/public/PublicNav";
import { participants } from "@/lib/mock-data";

export default function ParticipantsPage() {
  return (
    <OdinBackground>
      <PublicNav />
      <OdinSection>
        <OdinSectionTitle eyebrow="Warriors" title="Danh sách VÐV/Ð?i" description="Các chi?n binh sinh viên tham d? theo t?ng n?i dung thi d?u." />
        <FilteredParticipantGrid participants={participants} />
      </OdinSection>
      <Footer />
    </OdinBackground>
  );
}

