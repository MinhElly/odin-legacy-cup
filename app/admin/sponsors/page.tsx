import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminSponsorsPage() {
  return (
    <AdminShell title="Quản lý nhà tài trợ">
      <AdminPlaceholder title="Sponsors manager" description="Quản lý tier tài trợ, logo, website và thứ tự hiển thị trên trang chủ." />
    </AdminShell>
  );
}
