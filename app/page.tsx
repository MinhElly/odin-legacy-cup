import { Footer } from "@/components/public/Footer";
import { PublicNav } from "@/components/public/PublicNav";
import { MatchCard } from "@/components/odin/MatchCard";
import { OdinBackground } from "@/components/odin/OdinBackground";
import { OdinButton } from "@/components/odin/OdinButton";
import { OdinCard } from "@/components/odin/OdinCard";
import { OdinSection } from "@/components/odin/OdinSection";
import { OdinSectionTitle } from "@/components/odin/OdinSectionTitle";
import { ResultCard } from "@/components/odin/ResultCard";
import { DIVISION_LABELS, EVENT_INFO } from "@/lib/constants";
import { divisions, matches, sponsors } from "@/lib/mock-data";

export default function HomePage() {
  const upcoming = matches.filter((match) => match.status !== "FINISHED").slice(0, 3);
  const results = matches.filter((match) => match.status === "FINISHED").slice(0, 2);

  return (
    <OdinBackground>
      <PublicNav />
      <section className="relative mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl place-items-center px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="absolute inset-x-10 bottom-10 h-28 bg-[linear-gradient(135deg,transparent_20%,rgba(255,255,255,0.08)_21%,transparent_22%),linear-gradient(45deg,transparent_18%,rgba(0,0,0,0.8)_19%,transparent_20%)] opacity-50" />
        <div className="relative">
          <p className="font-display text-3xl uppercase text-odin-ember sm:text-5xl">{EVENT_INFO.subtitle}</p>
          <h1 className="mt-4 font-impact text-7xl uppercase leading-[0.85] text-odin-white drop-shadow-[0_0_32px_rgba(255,106,0,0.55)] sm:text-9xl lg:text-[12rem]">
            ODIN LEGACY CUP
          </h1>
          <p className="font-impact text-8xl uppercase leading-none text-odin-gold sm:text-[9rem]">2026</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <OdinButton href="/schedule">Xem lịch thi đấu</OdinButton>
            <OdinButton href="/results" variant="secondary">Xem kết quả</OdinButton>
            <OdinButton href="#" variant="gold">Đăng ký tham gia</OdinButton>
          </div>
        </div>
      </section>

      <OdinSection>
        <OdinSectionTitle eyebrow="Battle Arena" title="Sân chơi sinh viên rực lửa" />
        <OdinCard>
          <p className="max-w-5xl text-xl leading-9 text-odin-white">
            ODIN LEGACY CUP 2026 là giải đấu pickleball sinh viên thuộc HOLA Tour, mang đến một sân chơi thể thao năng động, cạnh tranh và chuyên nghiệp. Với concept Viking/Odin mạnh mẽ, giải đấu hướng tới tinh thần fair-play, kết nối cộng đồng sinh viên và tạo nên một trải nghiệm thi đấu đáng nhớ.
          </p>
        </OdinCard>
      </OdinSection>

      <OdinSection>
        <OdinSectionTitle eyebrow="Divisions" title="Nội dung thi đấu" />
        <div className="grid gap-4 md:grid-cols-3">
          {divisions.map((division) => (
            <OdinCard key={division.id}>
              <p className="font-display text-5xl uppercase text-odin-white">{division.name}</p>
              <p className="mt-3 font-display text-xl uppercase text-odin-ember">{DIVISION_LABELS[division.type]}</p>
            </OdinCard>
          ))}
        </div>
      </OdinSection>

      <OdinSection>
        <OdinSectionTitle eyebrow="Legacy Reasons" title="Vì sao phải ra sân" />
        <div className="grid gap-4 md:grid-cols-2">
          {[
            "Vận động viên được phát thẻ và dây thẻ tham dự.",
            "Đội ngũ media, livestream và bình luận viên chuyên nghiệp.",
            "Môi trường sinh viên năng động, lành mạnh.",
            "Teabreak với đồ ăn, thức uống miễn phí.",
          ].map((reason, index) => (
            <OdinCard key={reason}>
              <p className="font-impact text-5xl text-odin-orange">0{index + 1}</p>
              <p className="mt-3 text-xl text-odin-white">{reason}</p>
            </OdinCard>
          ))}
        </div>
      </OdinSection>

      <OdinSection>
        <OdinSectionTitle eyebrow="Next Battles" title="Trận sắp diễn ra" />
        <div className="grid gap-5 lg:grid-cols-2">
          {upcoming.map((match) => <MatchCard key={match.id} match={match} />)}
        </div>
      </OdinSection>

      <OdinSection>
        <OdinSectionTitle eyebrow="Scoreboard" title="Kết quả mới nhất" />
        <div className="grid gap-5 lg:grid-cols-2">
          {results.map((match) => <ResultCard key={match.id} match={match} />)}
        </div>
      </OdinSection>

      <OdinSection>
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <OdinCard>
            <p className="font-display text-2xl uppercase text-odin-ember">Venue</p>
            <p className="mt-2 font-display text-6xl uppercase leading-none text-odin-white">{EVENT_INFO.venue}</p>
          </OdinCard>
          <OdinCard>
            <p className="font-display text-2xl uppercase text-odin-ember">Sponsors</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {["Nhà tài trợ Vàng", "Nhà tài trợ Bạc", "Bảo trợ truyền thông", "Ban tổ chức"].map((tier, index) => (
                <div key={tier} className="border border-odin-line bg-black/35 p-4">
                  <p className="font-display text-xl uppercase text-odin-muted">{tier}</p>
                  <p className="font-display text-3xl uppercase text-odin-white">{sponsors[index]?.name}</p>
                </div>
              ))}
            </div>
          </OdinCard>
        </div>
      </OdinSection>
      <Footer />
    </OdinBackground>
  );
}
