import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminDashboardPage() {
  return (
    <AdminShell title="Tổng quan admin">
      <AdminPlaceholder title="Tournament control room" description="Tổng quan trận đấu, lịch thi đấu, kết quả live và trạng thái vận hành sẽ được kết nối Supabase ở phase tiếp theo." />
    </AdminShell>
  );
}
