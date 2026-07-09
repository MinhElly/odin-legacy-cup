import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminMatchesPage() {
  return (
    <AdminShell title="Quản lý trận đấu">
      <AdminPlaceholder title="Match operations" description="Cập nhật lịch, sân, tỉ số từng set, trạng thái trận và đội thắng." />
    </AdminShell>
  );
}
