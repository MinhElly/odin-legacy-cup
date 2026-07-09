import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminDivisionsPage() {
  return (
    <AdminShell title="Quản lý nội dung">
      <AdminPlaceholder title="Divisions manager" description="Quản lý Đơn nam, Đôi nam, Đôi nam nữ và thứ tự hiển thị." />
    </AdminShell>
  );
}
