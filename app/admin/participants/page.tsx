import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminParticipantsPage() {
  return (
    <AdminShell title="Quản lý VĐV/Đội">
      <AdminPlaceholder title="Participants manager" description="Tạo participant theo division, thêm thành viên và kiểm tra rule đội đơn/đôi." />
    </AdminShell>
  );
}
